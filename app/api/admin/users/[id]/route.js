import { NextResponse } from "next/server";
import { executeQuery } from "../../../db";
import { hashPassword, isAdminAuthorized } from "../../../../lib/auth";

export async function PUT(request, { params: paramsPromise }) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await paramsPromise;
    const numericId = parseInt(id, 10);
    if (!numericId || Number.isNaN(numericId)) {
      return NextResponse.json({ message: "Invalid user ID" }, { status: 400 });
    }

    const { userid, password } = await request.json();

    if (!userid) {
      return NextResponse.json(
        { message: "Username is required" },
        { status: 400 }
      );
    }

    const users = await executeQuery({
      query: "SELECT id FROM users WHERE id = $1 LIMIT 1",
      values: [numericId],
    });

    if (users.length === 0) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const existingUsers = await executeQuery({
      query: "SELECT id FROM users WHERE userid = $1 AND id <> $2 LIMIT 1",
      values: [userid, numericId],
    });

    if (existingUsers.length > 0) {
      return NextResponse.json(
        { message: "Username is already taken" },
        { status: 409 }
      );
    }

    if (password) {
      const passwordHash = hashPassword(password);
      await executeQuery({
        query: "UPDATE users SET userid = $1, password = $2 WHERE id = $3",
        values: [userid, passwordHash, numericId],
      });
    } else {
      await executeQuery({
        query: "UPDATE users SET userid = $1 WHERE id = $2",
        values: [userid, numericId],
      });
    }

    return NextResponse.json(
      { message: "User updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json(
      { message: "Failed to update user" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params: paramsPromise }) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await paramsPromise;
    const numericId = parseInt(id, 10);
    if (!numericId || Number.isNaN(numericId)) {
      return NextResponse.json({ message: "Invalid user ID" }, { status: 400 });
    }

    const users = await executeQuery({
      query: "SELECT id FROM users WHERE id = $1 LIMIT 1",
      values: [numericId],
    });

    if (users.length === 0) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    await executeQuery({
      query: "DELETE FROM users WHERE id = $1",
      values: [numericId],
    });

    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json(
      { message: "Failed to delete user" },
      { status: 500 }
    );
  }
}
