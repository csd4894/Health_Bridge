# Local setup

Use WSL Ubuntu and Node.js 22.15+ (or a newer supported release).

```bash
npm install
cp .env.example .env
npm start
```

Open http://localhost:3000 and http://localhost:3000/health. Run `npm test` in another terminal. Configure MySQL credentials in `.env` before database work. The initial server does not query MySQL. Commit `package-lock.json` after installation; never commit `.env`.

## Database setup

Set DB_HOST, DB_PORT, DB_USER and DB_PASSWORD in `.env`, then run `npm run db:init`. This creates the separate `Health_Bridge` database and six tables without dropping existing data. The old A3 database is not used. Sample data is not imported yet.
