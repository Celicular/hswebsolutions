import { NextResponse } from "next/server";
import { executeQuery } from "../db";
import { isAdminAuthorized } from "../../lib/auth";

export async function POST(request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const technologies = [
      "html",
      "css",
      "javascript",
      "react",
      "vue",
      "angular",
      "nextjs",
      "svelte",
      "bootstrap",
      "tailwind",
    ];

    for (const tech of technologies) {
      await executeQuery({
        query: "INSERT INTO frontend_technologies (tech_name) VALUES ($1) ON CONFLICT (tech_name) DO NOTHING",
        values: [tech],
      });
    }

    const result = await executeQuery({
      query: "SELECT * FROM frontend_technologies ORDER BY id ASC",
    });

    return NextResponse.json({
      message: "Successfully updated frontend technologies",
      technologies: result,
    });
  } catch (error) {
    console.error("Error updating technologies:", error);
    return NextResponse.json(
      { error: "Failed to update technologies" },
      { status: 500 }
    );
  }
}
