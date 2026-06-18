// src/app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import { readDB } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL || "admin@gmail.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin@123456";

    // 1. Check Admin Login
    if (email.toLowerCase() === adminEmail.toLowerCase()) {
      if (password === adminPassword) {
        return NextResponse.json({
          message: "Administrator authenticated successfully.",
          user: {
            id: "admin-system",
            name: "Admin",
            email: adminEmail.toLowerCase(),
            fullName: "System Administrator",
            description: "aro2c General System Manager",
            experience: 10,
            age: 35,
            role: "admin",
          },
        });
      } else {
        return NextResponse.json(
          { error: "Invalid administrative credentials." },
          { status: 401 }
        );
      }
    }

    // 2. Check Standard User Login
    const db = readDB();
    const user = db.users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (!user) {
      return NextResponse.json(
        { error: "No account found with this email." },
        { status: 404 }
      );
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Incorrect password." },
        { status: 401 }
      );
    }

    // Return user without passwordHash
    const { passwordHash: _, ...safeUser } = user;

    return NextResponse.json({
      message: "Authenticated successfully.",
      user: safeUser,
    });
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred during login." },
      { status: 500 }
    );
  }
}
