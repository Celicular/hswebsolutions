import { NextResponse } from "next/server";
import { executeQuery } from "../../../db.js";
import { isAdminAuthorized } from "../../../../lib/auth";

function parseJsonArray(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  try {
    const parsed = JSON.parse(val);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET(request, { params: paramsPromise }) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { id } = await paramsPromise;
    const numericId = parseInt(id, 10);

    if (!numericId || Number.isNaN(numericId)) {
      return NextResponse.json(
        { success: false, message: "Invalid submission ID" },
        { status: 400 }
      );
    }

    const submissions = await executeQuery({
      query: "SELECT * FROM vw_estimate_submissions_complete WHERE submission_id = $1 LIMIT 1",
      values: [numericId],
    });

    if (submissions.length === 0) {
      return NextResponse.json(
        { success: false, message: "Submission not found" },
        { status: 404 }
      );
    }

    const submission = { ...submissions[0] };
    submission.frontend_technologies = parseJsonArray(submission.frontend_technologies);
    submission.integrations = parseJsonArray(submission.integrations);
    submission.social_handles = parseJsonArray(submission.social_handles);
    submission.mobile_first = Boolean(submission.mobile_first);
    submission.convert_old_website = Boolean(submission.convert_old_website);
    submission.payment_gateway_enabled = Boolean(submission.payment_gateway_enabled);
    submission.google_ads_enabled = Boolean(submission.google_ads_enabled);
    submission.google_ads_has_account = Boolean(submission.google_ads_has_account);
    submission.google_ads_need_management = Boolean(submission.google_ads_need_management);

    return NextResponse.json({
      success: true,
      data: submission,
    });
  } catch (error) {
    console.error("Error fetching estimate submission details:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch submission details",
        error: process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request, { params: paramsPromise }) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { id } = await paramsPromise;
    const numericId = parseInt(id, 10);
    const data = await request.json();

    if (!numericId || Number.isNaN(numericId)) {
      return NextResponse.json(
        { success: false, message: "Invalid submission ID" },
        { status: 400 }
      );
    }

    if (!data.status) {
      return NextResponse.json(
        { success: false, message: "Status field is required" },
        { status: 400 }
      );
    }

    const validStatuses = ["pending", "in_review", "quoted", "accepted", "rejected"];
    if (!validStatuses.includes(data.status)) {
      return NextResponse.json(
        { success: false, message: "Invalid status value" },
        { status: 400 }
      );
    }

    const checkResult = await executeQuery({
      query: "SELECT id FROM estimate_submissions WHERE id = $1 LIMIT 1",
      values: [numericId],
    });

    if (checkResult.length === 0) {
      return NextResponse.json(
        { success: false, message: "Submission not found" },
        { status: 404 }
      );
    }

    await executeQuery({
      query: "UPDATE estimate_submissions SET status = $1 WHERE id = $2",
      values: [data.status, numericId],
    });

    return NextResponse.json({
      success: true,
      message: "Submission status updated successfully",
    });
  } catch (error) {
    console.error("Error updating submission status:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update submission status",
        error: process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
