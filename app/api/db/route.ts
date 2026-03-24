import pg from "pg";
import { contactSchema } from "../../lib/contact";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function getIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRateLimit(key: string) {
  const now = Date.now();
  const entry = rateLimit.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimit.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;

  entry.count += 1;
  return true;
}

const { Client } = pg;
const client = new Client({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
});

let connected = false;

async function getClient() {
  if (!connected) {
    await client.connect();
    connected = true;
  }
  return client;
}

export async function GET() {
  try {
    const c = await getClient();
    const res = await c.query("SELECT NOW()");
    console.log(res);
    return Response.json({ message: "It works!" });
  } catch (err) {
    console.log(err);
    return Response.json({ success: false, error: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
   try {
  const ip = getIp(request);
  if (!checkRateLimit(ip)) {
    return Response.json(
      { success: false, error: "Too many requests. Try again later." },
      { status: 429 }
    );
  }

  const body = await request.json()
  const { fullName, email, country, message } = body;
  const normalizedMessage = message == null ? "" : message; //change null values into blank if nothing is sent over

  let testValidation = contactSchema.safeParse({
    fullName,
    email,
    country,
    message: normalizedMessage,
  })

    if (!testValidation.success) {
      return Response.json({ success: false, error: "Validation error" }, { status: 400 });
    }

    const c = await getClient();
    await c.query(`CREATE TABLE IF NOT EXISTS contacts (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL,
      country VARCHAR(100) NOT NULL,
      message VARCHAR(500));`);

    await client.query(
      `INSERT INTO contacts (full_name, email, country, message)
      VALUES ($1, $2, $3, $4)`,
      [fullName, email, country, normalizedMessage]
    );

    return Response.json({ message: "Added data to database" });
  } catch (err) {
    console.log(err);
    return Response.json({ success: false, error: String(err) }, { status: 500 });
  }
}
