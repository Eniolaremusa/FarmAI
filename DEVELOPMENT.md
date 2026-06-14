# Development Workflow

## Running the app

During active development, run **only**:

```bash
npm run dev
```

Open the URL printed in the terminal (typically `http://localhost:3000`).

## Important: do not build while dev is running

Running `npm run build` while `npm run dev` is active **corrupts the `.next` cache** and causes missing CSS/JS assets (404s for `layout.css`, `main-app.js`, etc.). The page may briefly look styled, then regress to unstyled HTML.

This is a Next.js dev/prod cache conflict, not an application code bug.

## If build validation is required

1. **Stop** the dev server (`Ctrl+C` or kill the process on port 3000).
2. Run `npm run build`.
3. Optionally run `npm start` to test the production server.
4. When returning to development: delete `.next`, then restart dev:

```bash
rm -rf .next
npm run dev
```

## Recovery from a corrupted dev session

If styling disappears or assets return 404:

```bash
lsof -ti:3000 | xargs kill -9
rm -rf .next
npm run dev
```

Hard-refresh the browser (`Cmd+Shift+R`).

## Scripts reference

| Script | Purpose | Safe during dev? |
|--------|---------|------------------|
| `npm run dev` | Local development server | Yes |
| `npm run build` | Production build | **No** — stop dev first |
| `npm run start` | Production server | **No** — stop dev first |
| `npm run lint` | ESLint | Yes |
