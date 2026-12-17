import { NextResponse } from 'next/server';
import { sessionCookie } from '@/lib/site-session';

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(sessionCookie);
  return response;
}
