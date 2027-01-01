import type { NextResponse } from 'next/server';
import { respondWithTibiaData } from '@/lib/tibiadata-api';
import { fetchWorlds } from '@/lib/tibiadata-extra';

export const dynamic = 'force-dynamic';

export function GET(): Promise<NextResponse> {
  return respondWithTibiaData(fetchWorlds, { scope: 'worlds.get', resource: 'worlds' });
}
