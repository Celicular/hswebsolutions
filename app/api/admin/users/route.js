import { NextResponse } from "next/server";
import { executeQuery } from "../../db";
import { hashPassword, isAdminAuthorized } from "../../../lib/auth";

export async function GET(request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const users = await executeQuery({
      query: "SELECT id, userid, created_at FROM users ORDER BY id ASC",
    });
    return NextResponse.json({ users }, { status: 200 });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { message: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { userid, password } = await request.json();

    if (!userid || !password) {
      return NextResponse.json(
        { message: "Username and password are required" },
        { status: 400 }
      );
    }

    const existingUsers = await executeQuery({
      query: "SELECT id FROM users WHERE userid = $1 LIMIT 1",
      values: [userid],
    });

    if (existingUsers.length > 0) {
      return NextResponse.json(
        { message: "User with this username already exists" },
        { status: 409 }
      );
    }

    const passwordHash = hashPassword(password);
    const result = await executeQuery({
      query: "INSERT INTO users (userid, password) VALUES ($1, $2) RETURNING id",
      values: [userid, passwordHash],
    });

    return NextResponse.json(
      {
        message: "User created successfully",
        userId: result.insertId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { message: "Failed to create user" },
      { status: 500 }
    );
  }
}
