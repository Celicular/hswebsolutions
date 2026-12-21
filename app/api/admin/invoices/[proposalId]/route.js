import { NextResponse } from "next/server";
import { executeQuery } from "../../../../lib/db";
import { isAdminAuthorized } from "../../../../lib/auth";

export async function GET(request, { params: paramsPromise }) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { proposalId } = await paramsPromise;

    if (!proposalId) {
      return NextResponse.json(
        { error: "Proposal ID required" },
        { status: 400 }
      );
    }

    const invoices = await executeQuery({
      query: `
        SELECT id, invoice_id, invoice_type, milestone_id,
               razorpay_invoice_id, razorpay_short_url, amount, status, generated_at
        FROM invoices
        WHERE proposal_id = $1
        ORDER BY generated_at DESC
      `,
      values: [proposalId],
    });

    return NextResponse.json(
      {
        success: true,
        data: invoices.map((inv) => ({ ...inv, amount: Number(inv.amount) })),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return NextResponse.json(
      { error: "Failed to fetch invoices" },
      { status: 500 }
    );
  }
}
