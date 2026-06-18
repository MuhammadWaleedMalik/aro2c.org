// src/app/api/pricing/checkout/route.ts
import { NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, packageType, cardNumber, cardholderName, expiry, cvv } = body;

    if (!userId || !packageType || !cardNumber || !cardholderName || !expiry || !cvv) {
      return NextResponse.json(
        { error: "Missing required checkout parameters." },
        { status: 400 }
      );
    }

    const validPackages = ["Basic", "Standard", "Premium"];
    if (!validPackages.includes(packageType)) {
      return NextResponse.json(
        { error: "Invalid subscription package selected." },
        { status: 400 }
      );
    }

    const db = readDB();
    const userIndex = db.users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { error: "User account not found." },
        { status: 404 }
      );
    }

    // Mask card number for display safety but store mock digits
    const maskedCard = cardNumber.replace(/\s+/g, "");
    const displayCard = "•••• •••• •••• " + maskedCard.slice(-4);

    // Save package data & card credentials to user record
    db.users[userIndex].activePackage = packageType;
    db.users[userIndex].packageStatus = "active";
    db.users[userIndex].cardDetails = {
      cardNumber: displayCard,
      cardholderName,
      expiry,
      cvv: cvv, // stored for simple CRUD testing
    };

    writeDB(db);

    const { passwordHash: _, ...safeUser } = db.users[userIndex];

    return NextResponse.json({
      message: `Successfully subscribed to the ${packageType} Package.`,
      user: safeUser,
    });
  } catch (error) {
    console.error("Checkout API error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred during checkout." },
      { status: 500 }
    );
  }
}
