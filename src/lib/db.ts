// src/lib/db.ts
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "src/data/db.json");

export interface UserDB {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  fullName: string;
  description: string;
  experience: number;
  age: number;
  role: "admin" | "user";
  activePackage?: string; // "Basic" | "Standard" | "Premium"
  packageStatus?: "active" | "suspended";
  cardDetails?: {
    cardNumber: string;
    cardholderName: string;
    expiry: string;
    cvv: string;
  };
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
}

export interface DBData {
  users: UserDB[];
  contactInfo: ContactInfo;
}

const defaultData: DBData = {
  users: [],
  contactInfo: {
    email: "contact@aro2c.com",
    phone: "+1 (800) 555-0199",
    address: "500 Howard St, San Francisco, CA 94105",
  },
};

export function readDB(): DBData {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const dir = path.dirname(DB_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), "utf-8");
      return defaultData;
    }
    const content = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    console.error("Error reading database:", error);
    return defaultData;
  }
}

export function writeDB(data: DBData): void {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing database:", error);
  }
}
