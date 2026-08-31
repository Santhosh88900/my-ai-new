# AI Chat Assistant (Backend)

Simple Express backend that forwards chat messages to OpenAI.

Quick start

1. Copy `.env.example` to `.env` and set `OPENAI_API_KEY`.

2. Install dependencies:

```bash
npm install
```

3. Run locally:

```bash
npm run dev   # requires nodemon
# or
npm start
```

API

POST /api/chat

Request body (JSON):

{
  "message": "Hello",
  "language": "auto", // or a language like "Tamil"
  "history": [{ "role": "user|assistant|system", "content": "..." }]
}

Response:

{
  "reply": "..."
}

Notes

- This is a minimal example; validate user input and add rate-limiting for production.
- The `openai` SDK usage in this repo matches the snippet you provided. If your installed SDK differs, adjust the client calls accordingly.
