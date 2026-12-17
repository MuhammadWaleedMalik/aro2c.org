import { requireSiteAdmin } from '@/lib/site-session';
// src/app/api/admin/users/route.ts
import { NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";

export async function GET(request: Request) {
  try {
    if (!(await requireSiteAdmin())) return NextResponse.json({ error: 'Administrator access required.' }, { status: 403 });
    const db = (await readDB());
    
    // Return all registered users, omitting password hashes
    const safeUsers = db.users.map(({ passwordHash: _, ...user }) => user);
    
    return NextResponse.json({ users: safeUsers });
  } catch (error) {
    console.error("Admin Fetch Users error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred while retrieving user list." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await requireSiteAdmin())) return NextResponse.json({ error: 'Administrator access required.' }, { status: 403 });
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter 'userId'." },
        { status: 400 }
      );
    }

    const db = (await readDB());
    const userIndex = db.users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { error: "User account not found." },
        { status: 404 }
      );
    }

    // Delete user from db array
    db.users.splice(userIndex, 1);
    (await writeDB(db));

    return NextResponse.json({
      message: "User account permanently deleted.",
      success: true,
    });
  } catch (error) {
    console.error("Admin Delete User error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred while deleting the user." },
      { status: 500 }
    );
  }
}
