const net = require("node:net");
const tls = require("node:tls");

function cleanHeader(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

function smtpEncode(value) {
  return Buffer.from(String(value || ""), "utf8").toString("base64");
}

function escapeData(value) {
  return String(value || "").replace(/\r?\n/g, "\r\n").replace(/^\./gm, "..");
}

function getSmtpConfig(env = process.env) {
  const host = env.SMTP_HOST;
  const port = Number(env.SMTP_PORT) || 465;
  const user = env.SMTP_USER;
  const pass = env.SMTP_PASS;
  const to = env.CONTACT_TO_EMAIL || env.REACT_APP_CONTACT_EMAIL || "rajnishmishra198@gmail.com";
  const from = env.SMTP_FROM || user;

  if (!host || !user || !pass || !to || !from) return null;
  return {
    host,
    port,
    secure: String(env.SMTP_SECURE || (port === 465 ? "true" : "false")).toLowerCase() === "true",
    user,
    pass,
    to,
    from,
  };
}

function createSmtpSession(config) {
  let socket;
  let buffer = "";

  function connectSocket() {
    return new Promise((resolve, reject) => {
      const options = { host: config.host, port: config.port, servername: config.host };
      socket = config.secure ? tls.connect(options, resolve) : net.connect(options, resolve);
      socket.setTimeout(15000);
      socket.on("data", (chunk) => {
        buffer += chunk.toString("utf8");
      });
      socket.on("timeout", () => reject(new Error("SMTP connection timed out.")));
      socket.on("error", reject);
    });
  }

  function readResponse() {
    return new Promise((resolve, reject) => {
      const startedAt = Date.now();

      function check() {
        const lines = buffer.split(/\r?\n/);
        for (let index = 0; index < lines.length; index += 1) {
          if (/^\d{3} /.test(lines[index])) {
            const response = lines.slice(0, index + 1).join("\n");
            buffer = lines.slice(index + 1).join("\n");
            return resolve(response);
          }
        }

        if (Date.now() - startedAt > 15000) return reject(new Error("SMTP server did not respond."));
        return setTimeout(check, 25);
      }

      check();
    });
  }

  async function command(line, expectedCodes) {
    socket.write(`${line}\r\n`);
    const response = await readResponse();
    const code = Number(response.slice(0, 3));
    if (!expectedCodes.includes(code)) throw new Error(`SMTP command failed: ${response}`);
    return response;
  }

  async function startTls() {
    await command("STARTTLS", [220]);
    socket = tls.connect({ socket, servername: config.host });
    await new Promise((resolve, reject) => {
      socket.once("secureConnect", resolve);
      socket.once("error", reject);
    });
  }

  return {
    async connect() {
      await connectSocket();
      const greeting = await readResponse();
      if (Number(greeting.slice(0, 3)) !== 220) throw new Error(`SMTP greeting failed: ${greeting}`);
    },
    command,
    startTls,
    close() {
      if (socket) socket.end();
    },
  };
}

function buildContactEmail(submission) {
  const subject = `Website contact: ${cleanHeader(submission.subject)}`;
  const text = [
    "New contact form message",
    "",
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    `Phone: ${submission.phone || "Not provided"}`,
    `Language: ${submission.language}`,
    "",
    "Message:",
    submission.message,
  ].join("\n");

  return { subject, text };
}

async function sendContactEmail(submission, config = getSmtpConfig()) {
  if (!config) return { sent: false, skipped: true, reason: "SMTP is not configured." };

  const session = createSmtpSession(config);
  const { subject, text } = buildContactEmail(submission);
  const message = [
    `From: ${cleanHeader(config.from)}`,
    `To: ${cleanHeader(config.to)}`,
    `Reply-To: ${cleanHeader(submission.email)}`,
    `Subject: ${cleanHeader(subject)}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    text,
  ].join("\r\n");

  try {
    await session.connect();
    await session.command("EHLO localhost", [250]);
    if (!config.secure) {
      await session.startTls();
      await session.command("EHLO localhost", [250]);
    }
    await session.command("AUTH LOGIN", [334]);
    await session.command(smtpEncode(config.user), [334]);
    await session.command(smtpEncode(config.pass), [235]);
    await session.command(`MAIL FROM:<${config.from}>`, [250]);
    await session.command(`RCPT TO:<${config.to}>`, [250, 251]);
    await session.command("DATA", [354]);
    await session.command(`${escapeData(message)}\r\n.`, [250]);
    await session.command("QUIT", [221]);
    return { sent: true, skipped: false };
  } finally {
    session.close();
  }
}

module.exports = { getSmtpConfig, sendContactEmail };
