
import { NextResponse } from 'next/server';
import { readDB } from '@/lib/db';
import { getSiteSession } from '@/lib/site-session';

export async function GET() {
  const claims = await getSiteSession();
  if (!claims) return NextResponse.json({ user: null });
  if (claims.role === 'admin') {
    return NextResponse.json({ user: { id: claims.id, name: 'Admin', email: process.env.ADMIN_EMAIL, fullName: 'System Administrator', role: 'admin' } });
  }
  const state = await readDB();
  const user = state.users.find(entry => entry.id === claims.id && entry.role === 'user');
  if (!user) return NextResponse.json({ user: null });
  const { passwordHash: _, ...safe } = user;
  return NextResponse.json({ user: safe });
}
