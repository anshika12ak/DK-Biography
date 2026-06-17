# Dhananjaya Kumar Website

Create React App frontend with contact form support through Web3Forms or the local Node.js backend and SQLite contact database.

## Requirements

- Node.js 22.5 or newer (the backend uses the built-in `node:sqlite` module)

## Development

Run the frontend and API together:

```powershell
npm run dev
```

- Website: `http://localhost:3000`
- API: `http://localhost:5000`
- Development SQLite database: `%TEMP%\DhananjayaKumarWebsite\site.db`

The React development server proxies `/api` requests to port `5000`.

## Contact Email With Web3Forms

1. Create a Web3Forms access key at `https://web3forms.com/`.
2. Add the key to `.env`:

```text
REACT_APP_WEB3FORMS_ACCESS_KEY=your-web3forms-access-key
```

3. Restart the React dev server.

When this key is present, the contact form sends directly to Web3Forms. If it is blank, the form uses the local `/api/contact` backend.

## Production

Set a private admin key, build the frontend, and start the server:

```powershell
$env:ADMIN_API_KEY="replace-with-a-long-random-secret"
npm run build
npm run server
```

The backend serves both the API and the production React build from the same port.

Optional environment variables:

- `PORT`: HTTP port, default `5000`
- `DATABASE_PATH`: SQLite file. Set this to a persistent writable path on the production server; otherwise development uses the OS temp directory.
- `ADMIN_API_KEY`: required to read contact submissions
- `CONTACT_TO_EMAIL`: inbox that receives contact form messages
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`: SMTP settings used to send contact form email

For Gmail, use an app password, not the normal account password:

Add these values to `.env`, then run `npm run dev` or `npm run server`.

```text
CONTACT_TO_EMAIL=rajnishmishra198@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-gmail-app-password
SMTP_FROM=your-email@gmail.com
```

## API

### Submit contact form

`POST /api/contact`

```json
{
  "name": "Visitor Name",
  "email": "visitor@example.com",
  "phone": "+91 00000 00000",
  "subject": "Website enquiry",
  "message": "I would like more information.",
  "language": "en"
}
```

### Read contact submissions

```powershell
$headers = @{ "X-Admin-API-Key" = $env:ADMIN_API_KEY }
Invoke-RestMethod -Uri "http://localhost:5000/api/admin/contact-submissions" -Headers $headers
```

Pagination parameters: `limit` (maximum `100`) and `offset`.

## Tests

```powershell
npm run server:test
npm run build
```
