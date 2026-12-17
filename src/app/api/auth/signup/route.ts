import { withSiteSession } from '@/lib/site-session';
// src/app/api/auth/signup/route.ts
import { NextResponse } from "next/server";
import { readDB, writeDB, UserDB } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, fullName, description, experience, age } = body;

    if (!name || !email || !password || !fullName) {
      return NextResponse.json(
        { error: "Username, email, password, and full name are required." },
        { status: 400 }
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail && email.toLowerCase() === adminEmail.toLowerCase()) {
      return NextResponse.json(
        { error: "This email address is reserved for system administration." },
        { status: 400 }
      );
    }

    const db = (await readDB());
    const userExists = db.users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (userExists) {
      return NextResponse.json(
        { error: "A user with this email already exists." },
        { status: 400 }
      );
    }

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const newUser: UserDB = {
      id: "usr-" + Math.random().toString(36).substring(2, 11),
      name,
      email: email.toLowerCase(),
      passwordHash,
      fullName,
      description: description || "",
      experience: Number(experience) || 0,
      age: Number(age) || 0,
      role: "user",
      packageStatus: "active",
    };

    db.users.push(newUser);
    (await writeDB(db));

    // Omit sensitive data
    const { passwordHash: _, ...safeUser } = newUser;

    return withSiteSession(NextResponse.json({ message: "Registration completed successfully.", user: safeUser }, { status: 201 }), { id: newUser.id, role: "user" });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred during registration." },
      { status: 500 }
    );
  }
}
