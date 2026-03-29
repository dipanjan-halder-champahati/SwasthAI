# SwasthAI

SwasthAI is a multilingual AI health companion built for hackathon demos and rural-accessibility use cases.

## Stack

- Frontend: React 18 + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB Atlas
- Auth: Clerk
- AI: Google Gemini

## Repo Layout

```text
swasthai/
|-- client/   # Vite frontend
|-- server/   # Express API
`-- README.md
```

This repo is a monorepo. Deploy `client` and `server` as two separate Vercel projects.

## Local Setup

1. Install backend dependencies:

```bash
cd server
npm install
```

2. Create `server/.env` from `server/.env.example`.

3. Install frontend dependencies:

```bash
cd ../client
npm install
```

4. Create `client/.env` from `client/.env.example`.

5. Start the backend:

```bash
cd server
npm run dev
```

6. Start the frontend:

```bash
cd client
npm run dev
```

The frontend runs on `http://localhost:3000` and proxies `/api` requests to the backend on `http://localhost:5000`.

## Environment Variables

### `server/.env`

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
MONGODB_DB_NAME=swasthai
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-2.5-flash
CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
CLERK_SECRET_KEY=your-clerk-secret-key
CLERK_JWT_KEY=your-clerk-jwt-key-optional
CLIENT_URL=http://localhost:3000,http://127.0.0.1:3000
MONGODB_REQUIRED=false
```

`CLIENT_URL` accepts a comma-separated allowlist, and wildcard `*` values are supported for preview URLs.

Example:

```env
CLIENT_URL=http://localhost:3000,http://127.0.0.1:3000,https://your-frontend-project.vercel.app,https://your-frontend-project-git-*.vercel.app
```

### `client/.env`

```env
VITE_API_URL=/api
VITE_CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
```

For local development keep `VITE_API_URL=/api`.

For the deployed frontend, change it to your backend Vercel URL:

```env
VITE_API_URL=https://your-api-project.vercel.app/api
```

## Deploy to Vercel

Do not deploy the repo root. Deploy the two apps separately.

### 1. Deploy the backend

Create a new Vercel project with the root directory set to `server`.

Set these environment variables in the Vercel dashboard:

- `MONGODB_URI`
- `MONGODB_DB_NAME`
- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `CLERK_JWT_KEY`
- `CLIENT_URL`
- `MONGODB_REQUIRED=true`

The backend includes a `server/vercel.json` rewrite so your API stays available under `/api/*`.

Example deployed health check:

```text
https://your-api-project.vercel.app/api/health-check
```

### 2. Deploy the frontend

Create a second Vercel project with the root directory set to `client`.

Set these environment variables:

- `VITE_CLERK_PUBLISHABLE_KEY`
- `VITE_API_URL=https://your-api-project.vercel.app/api`

The frontend includes `client/vercel.json` so React Router deep links work after deployment.

### 3. Update backend CORS

After the frontend project is created, add its production URL to the backend `CLIENT_URL`.

Example:

```env
CLIENT_URL=https://your-frontend-project.vercel.app
```

If you want preview deployments to work too, include a wildcard preview pattern:

```env
CLIENT_URL=https://your-frontend-project.vercel.app,https://your-frontend-project-git-*.vercel.app
```

## GitHub Checklist

Before pushing:

- Keep `client/.env` and `server/.env` out of Git
- Review `.gitignore`
- Make sure you are not committing `node_modules`, `dist`, logs, screenshots, or local debug files

Suggested commands:

```bash
git init
git add .
git commit -m "Prepare SwasthAI for deployment"
```

## Notes

- Node.js `20.x` is pinned in both apps for deployment consistency.
- The previous root-level Vercel Services config was removed because it depends on an experimental Vercel feature and is less reliable for a public hackathon submission.
- Prescription uploads already use in-memory buffers, which is safe for serverless deployment.
