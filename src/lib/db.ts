import { Pool, QueryResultRow } from "pg";

const globalForPg = globalThis as unknown as {
  __pgPool?: Pool;
};

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not configured. Set it in Netlify → Site Settings → Environment Variables."
    );
  }

  return new Pool({
    connectionString,
    ssl: {
      rejectUnauthorized: false,
    },
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 25000,
    keepAlive: true,
  });
}

export function getPool(): Pool {
  if (!globalForPg.__pgPool) {
    globalForPg.__pgPool = createPool();
    globalForPg.__pgPool.on("error", (err) => {
      console.error("PG pool idle error:", err.message);
    });
  }
  return globalForPg.__pgPool;
}

function isTransientDbError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = err.message.toLowerCase();
  return (
    msg.includes("timeout") ||
    msg.includes("terminated") ||
    msg.includes("econnreset") ||
    msg.includes("etimedout") ||
    msg.includes("connection")
  );
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<T[]> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const pool = getPool();
      const result = await pool.query<T>(text, params);
      return result.rows;
    } catch (err) {
      lastErr = err;
      if (!isTransientDbError(err) || attempt === 2) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  throw lastErr;
}

export async function queryOne<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}
