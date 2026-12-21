# API contract — frontend ↔ Express backend

The frontend (`frontend/src/components/contact/ContactForm.tsx`) is already built against this contract.
The backend (`backend/`) must implement it exactly.

Base URL: `NEXT_PUBLIC_API_URL` (frontend env), e.g. `http://localhost:4000` locally.

---

## `POST /api/v1/contact`

Receives a message from the contact form, validates it, stores it, and sends an email notification.

### Request

Headers: `Content-Type: application/json`

```json
{
  "name": "Priya Sharma",
  "email": "priya@company.com",
  "company": "Acme Ltd",
  "subject": "Job opportunity",
  "message": "Hi Dhanush, we'd like to talk about a backend role…",
  "website": ""
}
```

| Field | Rules |
|---|---|
| `name` | required, string, trimmed, 2–100 chars |
| `email` | required, valid email, max 254 chars |
| `company` | optional, string, max 120 chars (may be `""`) |
| `subject` | optional, string, max 120 chars (may be `""`) |
| `message` | required, string, trimmed, 10–5000 chars |
| `website` | **honeypot** — real users leave it empty. If it is not empty, treat as spam: return `201` (so bots learn nothing) but do not store or email |

### Responses

| Status | When | Body |
|---|---|---|
| `201 Created` | Message accepted | `{ "status": "received" }` |
| `400 Bad Request` | Validation failed | `{ "errors": { "<field>": "<message>" } }` — keys must be the field names above; the form shows each message under its field |
| `429 Too Many Requests` | Rate limit hit (suggested: 5 requests / 15 min per IP) | `{ "error": "Too many requests" }` |
| `500 Internal Server Error` | Anything unexpected | `{ "error": "Something went wrong" }` — never leak stack traces |

Example `400`:

```json
{ "errors": { "email": "Please enter a valid email address." } }
```

### CORS

Allow only the frontend origin(s): `http://localhost:3000` in development and the production site URL. Methods: `POST, OPTIONS`. Header: `Content-Type`.

---

## `GET /health`

Returns `200 { "status": "ok" }`. Used to check the API is up after deploying.
