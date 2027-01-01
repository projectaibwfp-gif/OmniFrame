import type { NextResponse } from 'next/server';
import { respondWithTibiaData } from '@/lib/tibiadata-api';
import { fetchSpells } from '@/lib/tibiadata-extra';

export const dynamic = 'force-dynamic';

export function GET(): Promise<NextResponse> {
  return respondWithTibiaData(fetchSpells, { scope: 'spells.get', resource: 'spells' });
}
