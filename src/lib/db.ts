import { MongoClient } from 'mongodb';
// src/lib/db.ts
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "src/data/db.json");

export interface UserDB {
  demoCheckout?: boolean;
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

type StoredDatabase = {_id: string; version: number; data: DBData};
const revisions = new WeakMap<DBData, number>();
let mongo: Promise<MongoClient> | undefined;

async function records() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is required.');
  mongo ??= new MongoClient(uri).connect().catch(error => { mongo = undefined; throw error; });
  return (await mongo).db().collection<StoredDatabase>('application_state');
}

function cleanData(data: DBData): DBData {
  const cleaned = JSON.parse(JSON.stringify(data, (key, value) =>
    /^(cardDetails|cardInfo|cardCredentials|cardNumber|cardholder|cardholderName|nameOnCard|cardExpiry|cardCvc|cvv|cvc)$/i.test(key) ? undefined : value,
  )) as DBData;
  const fields = cleaned.contactInfo as unknown as Record<string, unknown>;
  if (fields) {
    for (const key of Object.keys(fields)) {
      if (key.toLowerCase().endsWith('email')) fields[key] = "contact@aro2c.invalid";
      if (key.toLowerCase().includes('phone')) fields[key] = '12345678';
      if (key === 'companyName') fields[key] = "aro2c.org";
    }
  }
  return cleaned;
}

async function firstState(): Promise<DBData> {
  const defaults: DBData = defaultData;
  try {
    const source = await fs.promises.readFile(DB_PATH, 'utf8');
    const restored = JSON.parse(source) as Partial<DBData>;
    return cleanData({...defaults, ...restored});
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return cleanData(defaults);
  }
}

export async function readDB(): Promise<DBData> {
  const collection = await records();
  let current = await collection.findOne({_id: 'site'});
  if (!current) {
    const data = await firstState();
    await collection.updateOne({_id: 'site'}, {$setOnInsert: {version: 0, data}}, {upsert: true});
    current = await collection.findOne({_id: 'site'});
  }
  if (!current) throw new Error('Database initialization failed.');
  const data = cleanData(current.data);
  revisions.set(data, current.version);
  return data;
}

export async function writeDB(data: DBData): Promise<void> {
  const version = revisions.get(data);
  if (version === undefined) throw new Error('A fresh database snapshot is required.');
  const saved = await (await records()).updateOne({_id: 'site', version}, {$set: {data: cleanData(data)}, $inc: {version: 1}});
  if (!saved.matchedCount) throw new Error('The account data changed. Retry the request.');
  revisions.set(data, version + 1);
}
