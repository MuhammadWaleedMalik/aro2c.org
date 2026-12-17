
import { NextResponse } from 'next/server';

export const plans = { basic: 'Basic', standard: 'Standard', premium: 'Premium' } as const;
export type Plan = keyof typeof plans;

export async function demoPlan(request: Request): Promise<Plan | null> {
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== (request.headers.get('host') || new URL(request.url).host)) return null;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Object.keys(body).length !== 1 || typeof body.plan !== 'string') return null;
  const key = body.plan.trim().toLowerCase();
  return Object.hasOwn(plans, key) ? key as Plan : null;
}

export const invalidPlan = () => NextResponse.json({ error: 'Choose an available demo plan.' }, { status: 400 });
export const signIn = () => NextResponse.json({ error: 'Sign in with a customer account to select a demo plan.' }, { status: 401 });
export const checkoutError = () => NextResponse.json({ error: 'Unable to save the demo plan.' }, { status: 503 });
