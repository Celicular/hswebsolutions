import { NextResponse } from "next/server";
import { executeQuery } from "../../db";
import {
  buildSessionCookie,
  createSessionToken,
  verifyPassword,
} from "../../../lib/auth";

export async function POST(request) {
  try {
    const { userid, password } = await request.json();

    if (!userid || !password) {
      return NextResponse.json(
        { message: "Username and password are required" },
        { status: 400 }
      );
    }

    const envUser = process.env.ADMIN_USERNAME;
    const envPass = process.env.ADMIN_PASSWORD;
    if (envUser && envPass && userid === envUser && password === envPass) {
      const token = createSessionToken(userid);
      const response = NextResponse.json(
        { success: true, message: "Login successful", userid },
        { status: 200 }
      );
      response.headers.set("Set-Cookie", buildSessionCookie(token));
      return response;
    }

    try {
      const users = await executeQuery({
        query: "SELECT id, userid, password FROM users WHERE userid = $1 LIMIT 1",
        values: [userid],
      });

      if (users.length > 0 && verifyPassword(password, users[0].password)) {
        const token = createSessionToken(users[0].userid);
        const response = NextResponse.json(
          { success: true, message: "Login successful", userid: users[0].userid },
          { status: 200 }
        );
        response.headers.set("Set-Cookie", buildSessionCookie(token));
        return response;
      }
    } catch (dbError) {
      console.error("Login database error:", dbError.message);
    }

    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
