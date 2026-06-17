const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

function createDatabase(databasePath) {
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });

  const database = new DatabaseSync(databasePath);
  database.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS contact_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      public_id TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      language TEXT NOT NULL DEFAULT 'en',
      ip_address TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at
      ON contact_submissions(created_at DESC);
  `);

  const insertSubmission = database.prepare(`
    INSERT INTO contact_submissions (
      public_id, name, email, phone, subject, message,
      language, ip_address, user_agent, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const listSubmissions = database.prepare(`
    SELECT public_id, name, email, phone, subject, message,
           language, status, created_at
    FROM contact_submissions
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `);

  return {
    close: () => database.close(),
    insertContactSubmission: (submission) => insertSubmission.run(
      submission.publicId,
      submission.name,
      submission.email,
      submission.phone,
      submission.subject,
      submission.message,
      submission.language,
      submission.ipAddress,
      submission.userAgent,
      submission.createdAt
    ),
    listContactSubmissions: (limit, offset) => listSubmissions.all(limit, offset),
  };
}

module.exports = { createDatabase };
