# Premium Hindi Voice

Secure, GitHub-ready React/Vite voice studio with a server-side speech API proxy.

## Security model

- The repository must remain **Private** on GitHub.
- `VOICE_SPEAK_API_KEY` is read only by `server.js` or `api/generate-speech.js`.
- The browser calls `/api/generate-speech`; it never calls the provider directly.
- `.env` is ignored and must never be committed.
- `.env.example` contains only a placeholder.

## Local setup

Requirements: Node.js 18+ and npm.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell, use `Copy-Item .env.example .env`.

3. Open `.env` and set your private provider key:

   ```env
   VOICE_SPEAK_API_KEY=your_real_key_here
   ```

4. Build the frontend and start the server:

   ```bash
   npm run build
   npm start
   ```

   Open `http://localhost:3001`.

For frontend-only development, run `npm run dev`. Speech generation requires the backend route to be available.

## Deployment on Vercel

1. Import the repository and confirm **Private** visibility on GitHub before connecting it.
2. Add `VOICE_SPEAK_API_KEY` in Vercel Project Settings → Environment Variables for the environments you use.
3. Deploy with the existing `vercel.json` configuration. Vercel will expose `api/generate-speech.js` as the serverless route.
4. Do not add the key to Vite variables such as `VITE_*`; Vite variables are public in the browser bundle.

## GitHub upload checklist

Run these checks before the first push:

```bash
git status --short
git check-ignore .env
git grep -n -I -E "VOICE_SPEAK_API_KEY=|AIza|x-goog-api-key" -- ':!package-lock.json'
npm run build
```

The `git grep` command should return only server-side header references or documentation placeholders, never a real key. Verify that `.env` does not appear in `git status`, then commit and push to a **Private** repository.

Never commit `dist/`, `node_modules/`, `.env`, passwords, private keys, or access tokens.

## Project scripts

- `npm run dev` — Vite development server
- `npm run dev:server` — local backend watcher
- `npm run build` — production frontend build
- `npm start` — Express server serving the built app and API
- `npm run preview` — Vite preview server
