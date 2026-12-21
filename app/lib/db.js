import { Pool } from "pg";

const globalForPg = globalThis;

function getPool() {
  if (!globalForPg.__hsPgPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is not configured");
    }

    globalForPg.__hsPgPool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 15000,
    });
  }
  return globalForPg.__hsPgPool;
}

function sanitizeValues(values = []) {
  return values.map((value) => {
    if (value === undefined || (typeof value === "number" && Number.isNaN(value))) {
      return null;
    }
    return value;
  });
}

function attachMeta(result) {
  const rows = Array.isArray(result.rows) ? result.rows : [];
  rows.rowCount = result.rowCount ?? rows.length;
  rows.affectedRows = result.rowCount ?? 0;
  if (rows.length > 0 && rows[0] && rows[0].id !== undefined) {
    rows.insertId = rows[0].id;
  }
  return rows;
}

export async function executeQuery({ query, values = [] }) {
  const pool = getPool();
  const processedValues = sanitizeValues(values);
  const result =
    processedValues.length > 0
      ? await pool.query(query, processedValues)
      : await pool.query(query);
  return attachMeta(result);
}

export async function withTransaction(callback) {
  const pool = getPool();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const run = async (query, values = []) => {
      const processedValues = sanitizeValues(values);
      const result =
        processedValues.length > 0
          ? await client.query(query, processedValues)
          : await client.query(query);
      return attachMeta(result);
    };
    const output = await callback(run);
    await client.query("COMMIT");
    return output;
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch {}
    throw error;
  } finally {
    client.release();
  }
}

export { getPool };
