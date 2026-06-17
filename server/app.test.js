const assert = require("node:assert/strict");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { after, before, test } = require("node:test");
const { createApp } = require("./app");

const databasePath = path.join(os.tmpdir(), `dk-site-test-${process.pid}.db`);
const app = createApp({
  databasePath,
  adminApiKey: "test-admin-key",
  buildPath: path.join(os.tmpdir(), "missing-dk-build"),
  rateLimit: { maxRequests: 20 },
});
const server = http.createServer(app.handler);
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  app.close();
});

test("health endpoint reports database connection", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, database: "connected" });
});

test("contact submission is validated, saved, and available to admin", async () => {
  const invalidResponse = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "A", email: "invalid", subject: "Hi", message: "Short" }),
  });
  assert.equal(invalidResponse.status, 400);

  const response = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test User",
      email: "test@example.com",
      phone: "+91 12345 67890",
      subject: "Website enquiry",
      message: "This is a complete test message.",
      language: "en",
    }),
  });
  assert.equal(response.status, 201);
  assert.equal((await response.json()).ok, true);

  const adminResponse = await fetch(`${baseUrl}/api/admin/contact-submissions`, {
    headers: { "X-Admin-API-Key": "test-admin-key" },
  });
  assert.equal(adminResponse.status, 200);
  const result = await adminResponse.json();
  assert.equal(result.submissions.length, 1);
  assert.equal(result.submissions[0].email, "test@example.com");
});

test("admin endpoint rejects missing credentials", async () => {
  const response = await fetch(`${baseUrl}/api/admin/contact-submissions`);
  assert.equal(response.status, 401);
});

test("contact submission sends email when SMTP is configured", async () => {
  let sentSubmission;
  const mailApp = createApp({
    databasePath: path.join(os.tmpdir(), `dk-site-mail-test-${process.pid}.db`),
    buildPath: path.join(os.tmpdir(), "missing-dk-build"),
    rateLimit: { maxRequests: 20 },
    smtpConfig: {
      host: "smtp.example.com",
      port: 465,
      secure: true,
      user: "sender@example.com",
      pass: "secret",
      from: "sender@example.com",
      to: "owner@example.com",
    },
    sendContactEmail: async (submission) => {
      sentSubmission = submission;
      return { sent: true, skipped: false };
    },
  });
  const mailServer = http.createServer(mailApp.handler);
  await new Promise((resolve) => mailServer.listen(0, "127.0.0.1", resolve));
  const mailBaseUrl = `http://127.0.0.1:${mailServer.address().port}`;

  try {
    const response = await fetch(`${mailBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Mail User",
        email: "mail@example.com",
        phone: "",
        subject: "Email test",
        message: "This message verifies that email sending is called.",
        language: "en",
      }),
    });
    assert.equal(response.status, 201);
    const result = await response.json();
    assert.equal(result.emailSent, true);
    assert.equal(sentSubmission.email, "mail@example.com");
  } finally {
    await new Promise((resolve) => mailServer.close(resolve));
    mailApp.close();
  }
});
