import { NextResponse } from "next/server";
import { executeQuery } from "../../lib/db";
import { isAdminAuthorized } from "../../lib/auth";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const limitVal = Math.max(1, Math.min(50, parseInt(searchParams.get("limit") || "10", 10)));
  const pageVal = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const offsetVal = (pageVal - 1) * limitVal;
  const tag = searchParams.get("tag");
  const slug = searchParams.get("slug");
  const search = searchParams.get("search");

  try {
    const whereConditions = [];
    const filterParams = [];

    if (tag) {
      filterParams.push(`%${tag}%`);
      whereConditions.push(`tags ILIKE $${filterParams.length}`);
    }

    if (slug) {
      filterParams.push(slug);
      whereConditions.push(`slug = $${filterParams.length}`);
    }

    if (search) {
      filterParams.push(`%${search}%`);
      const idx = filterParams.length;
      whereConditions.push(
        `(title ILIKE $${idx} OR excerpt ILIKE $${idx} OR content ILIKE $${idx})`
      );
    }

    const whereSql =
      whereConditions.length > 0 ? ` WHERE ${whereConditions.join(" AND ")}` : "";

    const dataParams = [...filterParams, limitVal, offsetVal];
    const rows = await executeQuery({
      query: `SELECT * FROM blog_posts${whereSql} ORDER BY created_at DESC LIMIT $${dataParams.length - 1} OFFSET $${dataParams.length}`,
      values: dataParams,
    });

    const countResult = await executeQuery({
      query: `SELECT COUNT(*)::int AS total FROM blog_posts${whereSql}`,
      values: filterParams,
    });

    const totalPosts = Number(countResult[0]?.total || 0);

    const posts = rows.map((post) => ({
      id: post.id,
      title: post.title || "",
      slug: post.slug || "",
      excerpt: post.excerpt || "",
      content: post.content || "",
      featuredImage: post.image_url || "",
      image_url: post.image_url || "",
      tags: post.tags ? post.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      createdAt: post.created_at || new Date().toISOString(),
    }));

    return NextResponse.json({
      posts,
      totalPages: Math.ceil(totalPosts / limitVal),
      page: pageVal,
      total: totalPosts,
    });
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch blog posts",
        message: process.env.NODE_ENV === "development" ? error.message : "Database error",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, slug, excerpt, content, image_url, tags } = body;

    if (!title || !slug) {
      return NextResponse.json(
        { error: "Title and slug are required" },
        { status: 400 }
      );
    }

    const normalizedTags = Array.isArray(tags) ? tags.join(",") : tags || "";
    const result = await executeQuery({
      query: `
        INSERT INTO blog_posts (title, slug, excerpt, content, image_url, tags)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `,
      values: [title, slug, excerpt || "", content || "", image_url || "", normalizedTags],
    });

    return NextResponse.json({ success: true, post: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Error creating blog post:", error);
    const status = error.code === "23505" ? 409 : 500;
    return NextResponse.json(
      { error: status === 409 ? "A post with this slug already exists" : "Failed to create blog post" },
      { status }
    );
  }
}
