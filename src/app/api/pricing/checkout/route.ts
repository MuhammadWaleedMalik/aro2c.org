import { NextResponse } from 'next/server';
import { checkoutError, demoPlan, invalidPlan, plans, signIn } from '@/lib/demo-checkout';
import { readDB, writeDB } from '@/lib/db';
import { getSiteSession } from '@/lib/site-session';

export async function POST(request: Request) {
  try {
    const plan = await demoPlan(request);
    if (!plan) return invalidPlan();
    const session = await getSiteSession();
    if (!session || session.role !== 'user') return signIn();
    const state = await readDB();
    const user = state.users.find(entry => entry.id === session.id && entry.role === 'user');
    if (!user || user.packageStatus === 'suspended') return signIn();
    user.activePackage = plans[plan];
    user.packageStatus = 'active';
    user.demoCheckout = true;
    await writeDB(state);
    const { passwordHash: _, ...safe } = user;
    return NextResponse.json({ demo: true, plan: plans[plan], user: safe });
  } catch {
    return checkoutError();
  }
}
