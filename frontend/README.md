# Prompt-to-SQL Frontend

This directory contains the Next.js frontend for Prompt-to-SQL.

## Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The frontend calls `http://localhost:8000` by default. Set `NEXT_PUBLIC_API_URL` to use a different backend URL.

## Environment

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000
AUTH_SECRET=replace-with-a-long-random-string
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

When running with the repository Docker Compose setup, these Next.js variables are supplied by the Compose service.

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run start
```

See the repository [README](../README.md) for full setup and architecture documentation.
