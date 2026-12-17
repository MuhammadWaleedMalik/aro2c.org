
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export const sessionCookie = 'aro2c_session';
type Claims = {id: string; role: 'admin' | 'user'};

export function withSiteSession(response: NextResponse, claims: Claims) {
  const secret = process.env.JWT_SECRET;
  if (!secret) return NextResponse.json({ error: 'Authentication unavailable.' }, { status: 503 });
  const token = jwt.sign(claims, secret, { algorithm: 'HS256', expiresIn: '12h' });
  response.cookies.set(sessionCookie, token, {
    httpOnly: true, sameSite: 'lax', path: '/', maxAge: 43200,
    secure: process.env.SITE_SECURE_COOKIES === 'true',
  });
  return response;
}

export async function getSiteSession(): Promise<Claims | null> {
  const token = (await cookies()).get(sessionCookie)?.value;
  const secret = process.env.JWT_SECRET;
  if (!secret || !token) return null;
  try {
    const claims = jwt.verify(token, secret, { algorithms: ['HS256'] });
    if (typeof claims === 'string' || typeof claims.id !== 'string') return null;
    if (claims.role === 'admin' && claims.id === 'admin-system') return {id: claims.id, role: 'admin'};
    if (claims.role === 'user') return {id: claims.id, role: 'user'};
  } catch {
    return null;
  }
  return null;
}

export async function requireSiteAdmin() {
  return (await getSiteSession())?.role === 'admin';
}
