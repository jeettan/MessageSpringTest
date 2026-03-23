# Message Spring Mockup

# How to set up

1. Install dependencies:
   ```bash
   npm install
   ```
2. Install PostgreSQL locally (version 16 recommended).

3. Create `.env.local` in the project root with your database settings:
   ```bash
   PGHOST=your-host
   PGPORT=5432
   PGDATABASE=your-db
   PGUSER=your-user
   PGPASSWORD=your-password
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000`.

# Our approach to solving this problem

1. Built the UI in the App Router using reusable components for the hero, category grid, and demo form.
2. Mobile-optimized the components.
3. Validated input on both client and server using shared Zod logic.
4. Added frontend sanitization to trim whitespace before submitting.
5. Included simple rate limiting to guard against rapid repeated submissions.
6. SQL queries are parameterized to prevent SQL injection.
7. Kept styling consistent and responsive, with shared typography and spacing rules.
8. .env files are used to avoid hard-coding secrets.
