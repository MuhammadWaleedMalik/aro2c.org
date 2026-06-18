// src/app/api/auth/logout/route.ts
import { NextResponse } from "next/server";

export async function POST() {
  try {
    return NextResponse.json({
      message: "Session logged out successfully.",
      success: true,
    });
  } catch (error) {
    console.error("Logout API error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred during logout." },
      { status: 500 }
    );
  }
}
