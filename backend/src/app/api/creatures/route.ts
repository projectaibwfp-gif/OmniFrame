import type { NextResponse } from 'next/server';
import { respondWithTibiaData } from '@/lib/tibiadata-api';
import { fetchCreatures } from '@/lib/tibiadata';

export const dynamic = 'force-dynamic';

export function GET(): Promise<NextResponse> {
  return respondWithTibiaData(fetchCreatures, {
    scope: 'creatures.get',
    resource: 'creatures',
  });
}
