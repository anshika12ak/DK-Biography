const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { randomUUID, timingSafeEqual } = require("node:crypto");
const { createDatabase } = require("./database");
const { getSmtpConfig, sendContactEmail } = require("./mailer");

const MAX_BODY_BYTES = 20 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(JSON.stringify(payload));
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(left || "");
  const rightBuffer = Buffer.from(right || "");
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";

    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      body += chunk;
      if (Buffer.byteLength(body) > MAX_BODY_BYTES) {
        const error = new Error("Request body is too large.");
        error.statusCode = 413;
        reject(error);
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        const error = new Error("Request body must be valid JSON.");
        error.statusCode = 400;
        reject(error);
      }
    });
    request.on("error", reject);
  });
}

function clean(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function validateContact(payload) {
  const submission = {
    name: clean(payload.name, 120),
    email: clean(payload.email, 180).toLowerCase(),
    phone: clean(payload.phone, 40),
    subject: clean(payload.subject, 180),
    message: clean(payload.message, 5000),
    language: payload.language === "hi" ? "hi" : "en",
  };

  if (submission.name.length < 2) return { error: "Please enter your name." };
  if (!EMAIL_PATTERN.test(submission.email)) return { error: "Please enter a valid email address." };
  if (submission.subject.length < 3) return { error: "Please enter a subject." };
  if (submission.message.length < 10) return { error: "Please enter a message of at least 10 characters." };

  return { submission };
}

function getClientIp(request) {
  const forwarded = request.headers["x-forwarded-for"];
  return clean(Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0], 80)
    || request.socket.remoteAddress
    || "";
}

function createRateLimiter({ windowMs = 10 * 60 * 1000, maxRequests = 5 } = {}) {
  const clients = new Map();

  return (key) => {
    const now = Date.now();
    const existing = clients.get(key);
    if (!existing || existing.resetAt <= now) {
      clients.set(key, { count: 1, resetAt: now + windowMs });
      return false;
    }
    existing.count += 1;
    return existing.count > maxRequests;
  };
}

function serveBuildFile(requestPath, response, buildPath) {
  if (!fs.existsSync(buildPath)) return false;

  const requestedPath = requestPath === "/" ? "/index.html" : requestPath;
  const relativePath = path.normalize(decodeURIComponent(requestedPath)).replace(/^(\.\.[/\\])+/, "");
  let filePath = path.join(buildPath, relativePath);

  if (!filePath.startsWith(buildPath)) return false;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(buildPath, "index.html");
  }

  const extension = path.extname(filePath).toLowerCase();
  const contentTypes = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".ico": "image/x-icon",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
  };

  response.writeHead(200, {
    "Content-Type": contentTypes[extension] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  });
  fs.createReadStream(filePath).pipe(response);
  return true;
}

function createApp(options = {}) {
  const rootPath = options.rootPath || path.resolve(__dirname, "..");
  const databasePath = options.databasePath
    || process.env.DATABASE_PATH
    || path.join(os.tmpdir(), "DhananjayaKumarWebsite", "site.db");
  const buildPath = path.resolve(options.buildPath || path.join(rootPath, "build"));
  const adminApiKey = options.adminApiKey ?? process.env.ADMIN_API_KEY ?? "";
  const smtpConfig = options.smtpConfig === undefined ? getSmtpConfig() : options.smtpConfig;
  const sendMail = options.sendContactEmail || sendContactEmail;
  const database = createDatabase(databasePath);
  const isRateLimited = createRateLimiter(options.rateLimit);

  async function handler(request, response) {
    const url = new URL(request.url, "http://localhost");

    if (request.method === "GET" && url.pathname === "/api/health") {
      return json(response, 200, { ok: true, database: "connected" });
    }

    if (request.method === "POST" && url.pathname === "/api/contact") {
      const ipAddress = getClientIp(request);
      if (isRateLimited(ipAddress)) {
        return json(response, 429, { ok: false, message: "Too many messages. Please try again later." });
      }

      try {
        const payload = await readJson(request);
        const result = validateContact(payload);
        if (result.error) return json(response, 400, { ok: false, message: result.error });

        const publicId = randomUUID();
        database.insertContactSubmission({
          ...result.submission,
          publicId,
          ipAddress,
          userAgent: clean(request.headers["user-agent"], 300),
          createdAt: new Date().toISOString(),
        });

        const emailResult = await sendMail(result.submission, smtpConfig);
        if (!emailResult.sent && emailResult.skipped) {
          return json(response, 201, {
            ok: true,
            id: publicId,
            emailSent: false,
            message: "Message saved. Email sending is not configured.",
          });
        }

        return json(response, 201, {
          ok: true,
          id: publicId,
          emailSent: true,
          message: "Message sent successfully.",
        });
      } catch (error) {
        return json(response, error.statusCode || 500, { ok: false, message: error.message || "Unable to send message." });
      }
    }

    if (request.method === "GET" && url.pathname === "/api/admin/contact-submissions") {
      const providedKey = clean(request.headers["x-admin-api-key"], 300);
      if (!adminApiKey || !safeEqual(providedKey, adminApiKey)) {
        return json(response, 401, { ok: false, message: "Unauthorized." });
      }

      const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 50, 1), 100);
      const offset = Math.max(Number(url.searchParams.get("offset")) || 0, 0);
      return json(response, 200, {
        ok: true,
        submissions: database.listContactSubmissions(limit, offset),
      });
    }

    if (request.method === "GET" && serveBuildFile(url.pathname, response, buildPath)) return;
    return json(response, 404, { ok: false, message: "Not found." });
  }

  return { handler, close: database.close };
}

module.exports = { createApp, validateContact };
