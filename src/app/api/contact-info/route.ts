import { requireSiteAdmin } from '@/lib/site-session';
// src/app/api/contact-info/route.ts
import { NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";

export async function GET() {
  try {
    const db = (await readDB());
    return NextResponse.json(db.contactInfo);
  } catch (error) {
    console.error("Fetch Contact Info error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred while retrieving contact info." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    if (!(await requireSiteAdmin())) return NextResponse.json({ error: 'Administrator access required.' }, { status: 403 });
    const body = await request.json();
    const { email, phone, address } = body;

    if (!email || !phone || !address) {
      return NextResponse.json(
        { error: "Missing required contact info fields." },
        { status: 400 }
      );
    }

    const db = (await readDB());
    db.contactInfo = { email, phone, address };
    (await writeDB(db));

    return NextResponse.json({
      message: "Global website contact details updated successfully.",
      contactInfo: db.contactInfo,
    });
  } catch (error) {
    console.error("Update Contact Info error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred while saving contact info changes." },
      { status: 500 }
    );
  }
}
