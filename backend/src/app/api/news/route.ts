import type { NextResponse } from 'next/server';
import { respondWithTibiaData } from '@/lib/tibiadata-api';
import { fetchNews } from '@/lib/tibiadata';

export const dynamic = 'force-dynamic';

export function GET(): Promise<NextResponse> {
  return respondWithTibiaData(fetchNews, {
    scope: 'news.get',
    resource: 'Tibia news',
    messages: { loadFailed: 'Could not load Tibia news' },
  });
}
