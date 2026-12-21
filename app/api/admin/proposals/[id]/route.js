import { NextResponse } from "next/server";
import { executeQuery } from "../../../../lib/db";
import { logProposalAction } from "../../../../lib/proposal-utils-server";
import { isAdminAuthorized } from "../../../../lib/auth";

export async function GET(request, { params: paramsPromise }) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await paramsPromise;

    const proposal = await executeQuery({
      query: "SELECT * FROM proposals WHERE proposal_id = $1 LIMIT 1",
      values: [id],
    });

    if (!proposal || proposal.length === 0) {
      return NextResponse.json(
        { error: "Proposal not found" },
        { status: 404 }
      );
    }

    const p = proposal[0];
    return NextResponse.json({
      ...p,
      total_amount: Number(p.total_amount),
      milestones:
        typeof p.milestones === "string"
          ? JSON.parse(p.milestones)
          : p.milestones || [],
    });
  } catch (error) {
    console.error("Error fetching proposal:", error);
    return NextResponse.json(
      { error: "Failed to fetch proposal" },
      { status: 500 }
    );
  }
}

export async function PATCH(request, { params: paramsPromise }) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await paramsPromise;
    const body = await request.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json(
        { error: "Status is required" },
        { status: 400 }
      );
    }

    const validStatuses = [
      "draft",
      "sent",
      "viewed",
      "accepted",
      "rejected",
      "paid",
      "completed",
      "expired",
    ];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const existing = await executeQuery({
      query: "SELECT proposal_id FROM proposals WHERE proposal_id = $1 LIMIT 1",
      values: [id],
    });

    if (!existing || existing.length === 0) {
      return NextResponse.json(
        { error: "Proposal not found" },
        { status: 404 }
      );
    }

    await executeQuery({
      query: "UPDATE proposals SET status = $1, updated_at = NOW() WHERE proposal_id = $2",
      values: [status, id],
    });

    await logProposalAction(
      id,
      `status_changed_to_${status}`,
      null,
      `Status updated to ${status}`
    );

    return NextResponse.json({
      success: true,
      message: `Proposal status updated to ${status}`,
    });
  } catch (error) {
    console.error("Error updating proposal:", error);
    return NextResponse.json(
      { error: "Failed to update proposal" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params: paramsPromise }) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await paramsPromise;

    const existing = await executeQuery({
      query: "SELECT proposal_id FROM proposals WHERE proposal_id = $1 LIMIT 1",
      values: [id],
    });

    if (!existing || existing.length === 0) {
      return NextResponse.json(
        { error: "Proposal not found" },
        { status: 404 }
      );
    }

    await executeQuery({
      query: "DELETE FROM proposals WHERE proposal_id = $1",
      values: [id],
    });

    await logProposalAction(id, "deleted_by_admin", null);

    return NextResponse.json({
      success: true,
      message: "Proposal deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting proposal:", error);
    return NextResponse.json(
      { error: "Failed to delete proposal" },
      { status: 500 }
    );
  }
}
