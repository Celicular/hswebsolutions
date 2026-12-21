import { NextResponse } from "next/server";
import { executeQuery } from "../../db.js";
import { isAdminAuthorized } from "../../../lib/auth";

export async function GET(request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.max(1, Math.min(100, parseInt(searchParams.get("limit") || "10", 10)));
    const offset = (page - 1) * limit;

    let startDate = searchParams.get("startDate") || null;
    let endDate = searchParams.get("endDate") || null;
    const status = searchParams.get("status") || null;
    const search = searchParams.get("search") || null;

    if (startDate) startDate = new Date(startDate).toISOString().split("T")[0];
    if (endDate) endDate = new Date(endDate).toISOString().split("T")[0];

    const whereConditions = [];
    const queryParams = [];

    if (startDate) {
      queryParams.push(startDate);
      whereConditions.push(`submitted_at::date >= $${queryParams.length}::date`);
    }

    if (endDate) {
      queryParams.push(endDate);
      whereConditions.push(`submitted_at::date <= $${queryParams.length}::date`);
    }

    if (status) {
      queryParams.push(status);
      whereConditions.push(`status = $${queryParams.length}`);
    }

    if (search) {
      queryParams.push(`%${search}%`);
      const idx = queryParams.length;
      whereConditions.push(`(name ILIKE $${idx} OR email ILIKE $${idx} OR business_name ILIKE $${idx})`);
    }

    const whereClause =
      whereConditions.length > 0 ? ` WHERE ${whereConditions.join(" AND ")}` : "";

    const countResult = await executeQuery({
      query: `SELECT COUNT(*)::int AS total FROM estimate_submissions${whereClause}`,
      values: queryParams,
    });

    const total = Number(countResult[0]?.total || 0);

    if (total === 0) {
      return NextResponse.json({
        success: true,
        data: [],
        pagination: { total: 0, page, limit, totalPages: 0 },
      });
    }

    const dataParams = [...queryParams, limit, offset];
    const submissions = await executeQuery({
      query: `
        SELECT id, name, business_name, email, phone, submitted_at, status
        FROM estimate_submissions${whereClause}
        ORDER BY submitted_at DESC
        LIMIT $${dataParams.length - 1} OFFSET $${dataParams.length}
      `,
      values: dataParams,
    });

    return NextResponse.json({
      success: true,
      data: submissions,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching estimate submissions:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch estimate submissions",
        error: process.env.NODE_ENV === "development" ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
