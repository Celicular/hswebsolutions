"use server";

import { executeQuery } from "./db";

export async function generateProposalId() {
  const result = await executeQuery({
    query: `SELECT COALESCE(MAX(CAST(SUBSTRING(proposal_id FROM 5) AS INTEGER)), 0) AS max_id FROM proposals WHERE proposal_id ~ '^PROP[0-9]+$'`,
    values: [],
  });

  const maxId = Number(result[0]?.max_id || 0);
  const newId = String(maxId + 1).padStart(4, "0");
  return `PROP${newId}`;
}

export async function logProposalAction(proposalId, action, userId = null, details = null) {
  try {
    if (proposalId && typeof proposalId === "object") {
      await executeQuery({
        query: `
          INSERT INTO proposal_audit_log (proposal_id, action, changed_by, details)
          VALUES ($1, $2, $3, $4)
        `,
        values: [
          proposalId.proposal_id,
          proposalId.action,
          proposalId.changed_by || null,
          proposalId.details || null,
        ],
      });
      return;
    }

    await executeQuery({
      query: `
        INSERT INTO proposal_audit_log (proposal_id, action, changed_by, details)
        VALUES ($1, $2, $3, $4)
      `,
      values: [proposalId, action, userId || null, details || null],
    });
  } catch (error) {
    console.error("Error logging proposal action:", error.message);
  }
}
