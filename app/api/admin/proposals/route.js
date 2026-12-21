import { NextResponse } from "next/server";
import { executeQuery } from "../../../lib/db";
import {
  generateProposalId,
  logProposalAction,
} from "../../../lib/proposal-utils-server";
import { validateProposalData } from "../../../lib/proposal-utils";
import { isAdminAuthorized } from "../../../lib/auth";

export async function GET(request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page"), 10) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(searchParams.get("limit"), 10) || 10));
    const status = searchParams.get("status") || "";
    const search = searchParams.get("search") || "";
    const offset = (page - 1) * limit;

    const conditions = [];
    const values = [];

    if (status) {
      values.push(status);
      conditions.push(`status = $${values.length}`);
    }

    if (search) {
      values.push(`%${search}%`);
      const idx = values.length;
      conditions.push(
        `(client_name ILIKE $${idx} OR client_email ILIKE $${idx} OR proposal_id ILIKE $${idx})`
      );
    }

    const whereSql = conditions.length > 0 ? ` WHERE ${conditions.join(" AND ")}` : "";

    const countResult = await executeQuery({
      query: `SELECT COUNT(*)::int AS total FROM proposals${whereSql}`,
      values,
    });
    const total = Number(countResult[0]?.total || 0);

    const dataValues = [...values, limit, offset];
    const proposals = await executeQuery({
      query: `SELECT * FROM proposals${whereSql} ORDER BY created_at DESC LIMIT $${dataValues.length - 1} OFFSET $${dataValues.length}`,
      values: dataValues,
    });

    const parsedProposals = proposals.map((p) => ({
      ...p,
      total_amount: Number(p.total_amount),
      milestones:
        typeof p.milestones === "string"
          ? JSON.parse(p.milestones)
          : p.milestones || [],
    }));

    return NextResponse.json(
      {
        success: true,
        data: parsedProposals,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
          limit,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching proposals:", error);
    return NextResponse.json(
      { error: "Failed to fetch proposals" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();

    const validationErrors = validateProposalData(data);
    if (validationErrors) {
      return NextResponse.json(
        { error: "Validation failed", details: validationErrors },
        { status: 400 }
      );
    }

    const proposalId = await generateProposalId();
    const milestonesJson = JSON.stringify(data.milestones || []);

    await executeQuery({
      query: `
        INSERT INTO proposals (
          proposal_id, client_name, client_phone, client_email,
          company_name, company_phone, company_email, old_website_url,
          pdf_google_drive_link, payment_policies, total_amount,
          advance_payment_count, milestone_count, milestones,
          notes, status, payment_status, created_by
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15, $16, $17, $18)
      `,
      values: [
        proposalId,
        data.client_name,
        data.client_phone,
        data.client_email,
        data.company_name,
        data.company_phone,
        data.company_email,
        data.old_website_url || null,
        data.pdf_google_drive_link,
        data.payment_policies,
        data.total_amount,
        data.advance_payment_count || 0,
        data.milestone_count || 0,
        milestonesJson,
        data.notes || null,
        "draft",
        "pending",
        data.created_by || null,
      ],
    });

    await logProposalAction(proposalId, "created", data.created_by || null);

    return NextResponse.json(
      {
        success: true,
        message: "Proposal created successfully",
        proposal_id: proposalId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating proposal:", error);
    return NextResponse.json(
      { error: "Failed to create proposal" },
      { status: 500 }
    );
  }
}
