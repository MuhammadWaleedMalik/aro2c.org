import { requireSiteAdmin } from '@/lib/site-session';
// src/app/api/admin/suspend/route.ts
import { NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";

export async function POST(request: Request) {
  try {
    if (!(await requireSiteAdmin())) return NextResponse.json({ error: 'Administrator access required.' }, { status: 403 });
    const body = await request.json();
    const { userId, action } = body; // action is either "suspend" or "reactivate"

    if (!userId || !action) {
      return NextResponse.json(
        { error: "Missing required parameters 'userId' or 'action'." },
        { status: 400 }
      );
    }

    if (action !== "suspend" && action !== "reactivate") {
      return NextResponse.json(
        { error: "Invalid action specifier. Use 'suspend' or 'reactivate'." },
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

    // Toggle status parameters
    const newStatus = action === "suspend" ? "suspended" : "active";
    db.users[userIndex].packageStatus = newStatus;

    (await writeDB(db));

    const { passwordHash: _, ...safeUser } = db.users[userIndex];

    return NextResponse.json({
      message: `User subscription package has been set to ${newStatus}.`,
      user: safeUser,
    });
  } catch (error) {
    console.error("Admin Suspend API error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred while updating the package status." },
      { status: 500 }
    );
  }
}
