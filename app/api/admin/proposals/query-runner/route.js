import { NextResponse } from "next/server";
import { executeQuery } from "../../../../lib/db";
import { isAdminAuthorized } from "../../../../lib/auth";

const ALLOWED_COMMANDS = [
  "SELECT",
  "CREATE",
  "ALTER",
  "DROP",
  "INSERT",
  "UPDATE",
  "DELETE",
  "TRUNCATE",
  "WITH",
];

const RESTRICTED_TOKENS = ["users", "admin_", "system_", "pg_shadow", "pg_authid"];

export async function POST(request) {
  const runnerPassword = request.headers.get("x-query-runner-password");
  const expectedPassword = process.env.QUERY_RUNNER_PASSWORD;
  const hasPasswordMatch = Boolean(expectedPassword && runnerPassword === expectedPassword);

  if (!isAdminAuthorized(request) && !hasPasswordMatch) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let trimmedQuery = "";
  try {
    const { query } = await request.json();

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { error: "Query is required and must be a string" },
        { status: 400 }
      );
    }

    trimmedQuery = query.trim();

    const queryWithoutComments = trimmedQuery
      .split("\n")
      .filter((line) => !line.trim().startsWith("--"))
      .join("\n")
      .trim();

    const firstCommand = queryWithoutComments.split(/\s+/)[0]?.toUpperCase() || "";
    if (!ALLOWED_COMMANDS.includes(firstCommand)) {
      return NextResponse.json(
        { error: `Command '${firstCommand}' is not allowed` },
        { status: 400 }
      );
    }

    const queryLower = trimmedQuery.toLowerCase();
    for (const token of RESTRICTED_TOKENS) {
      const pattern = new RegExp(`\\b${token}`);
      if (pattern.test(queryLower)) {
        return NextResponse.json(
          { error: `Access to '${token}*' is restricted` },
          { status: 403 }
        );
      }
    }

    const startTime = Date.now();
    const queries = trimmedQuery
      .split(";")
      .map((q) => q.trim())
      .filter((q) => q.length > 0);

    const allResults = [];
    let totalAffectedRows = 0;

    for (const singleQuery of queries) {
      const results = await executeQueryWithTimeout(singleQuery, 30000);
      allResults.push(Array.from(results));
      if (results.affectedRows) {
        totalAffectedRows += results.affectedRows;
      }
    }

    const executionTime = ((Date.now() - startTime) / 1000).toFixed(2);
    await logQueryExecution(trimmedQuery, "success", executionTime);

    return NextResponse.json(
      {
        success: true,
        message: `${queries.length} query(ies) executed successfully`,
        execution_time: `${executionTime}s`,
        affected_rows: totalAffectedRows,
        results: allResults,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Query runner error:", error.message);
    await logQueryExecution(trimmedQuery, "error", error.message);

    return NextResponse.json(
      {
        success: false,
        error: "Query execution failed",
        message: String(error.message || "").substring(0, 200),
      },
      { status: 500 }
    );
  }
}

function executeQueryWithTimeout(query, timeout) {
  return Promise.race([
    executeQuery({ query, values: [] }),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Query timeout")), timeout)
    ),
  ]);
}

async function logQueryExecution(query, status, details) {
  try {
    await executeQuery({
      query: `
        INSERT INTO query_execution_log (query_text, status, details)
        VALUES ($1, $2, $3)
      `,
      values: [query.substring(0, 500), status, String(details || "").substring(0, 500)],
    });
  } catch {}
}
