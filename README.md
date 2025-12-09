# Simple Tabs App (React + Express + MongoDB)

This repository contains a minimal example webapp that displays objects organized by tabs. Each object shows three attributes.

Structure:
- `server/` - Express server with Mongoose model and `/api/items` endpoint
- `client/` - Vite + React frontend using Axios to fetch items

Quick start (Windows PowerShell):

1) Start MongoDB locally or provide a MongoDB URI in `server/.env` (copy from `.env.example`)

2) Install server deps and seed sample data:

```powershell
cd server; npm install; cp .env.example .env; # edit .env if needed
npm run seed
npm run dev
```

3) Run client:

```powershell
cd client; npm install; npm run dev
```

Open the client in your browser (Vite will show the URL, usually `http://localhost:5173`). The client proxies `/api` to `http://localhost:4000` during development.

Notes:
- The server listens on port `4000` by default.
- To change the MongoDB connection, edit `server/.env` and set `MONGO_URI`.

If you'd like, I can:
- Add create/update/delete endpoints and UI for editing items
- Add user authentication
- Deploy this to a cloud provider (Heroku / Railway / Vercel)
