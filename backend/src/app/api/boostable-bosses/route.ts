import type { NextResponse } from 'next/server';
import { respondWithTibiaData } from '@/lib/tibiadata-api';
import { fetchBoostableBosses } from '@/lib/tibiadata';

export const dynamic = 'force-dynamic';

export function GET(): Promise<NextResponse> {
  return respondWithTibiaData(fetchBoostableBosses, {
    scope: 'boostable-bosses.get',
    resource: 'boostable bosses',
  });
}
