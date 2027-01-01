import type { NextResponse } from 'next/server';
import { respondWithTibiaData } from '@/lib/tibiadata-api';
import { fetchFansites } from '@/lib/tibiadata-extra';

export const dynamic = 'force-dynamic';

export function GET(): Promise<NextResponse> {
  return respondWithTibiaData(fetchFansites, {
    scope: 'fansites.get',
    resource: 'fansites',
  });
}
