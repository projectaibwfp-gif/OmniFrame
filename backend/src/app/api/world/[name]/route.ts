import type { NextResponse, NextRequest } from 'next/server';
import { TibiaNameParamSchema } from '@shared/api-schemas';
import { respondWithTibiaData } from '@/lib/tibiadata-api';
import { parseRouteParams } from '@/lib/request-validation';
import { fetchWorld } from '@/lib/tibiadata-extra';

export const dynamic = 'force-dynamic';

interface RouteParams extends Record<string, string | undefined> {
  name: string;
}

export async function GET(
  _request: NextRequest,
  props: { params: Promise<RouteParams> },
): Promise<NextResponse> {
  const validation = parseRouteParams(await props.params, TibiaNameParamSchema, {
    scope: 'world.get',
  });
  if (!validation.ok) {
    return validation.response;
  }

  const { name } = validation.data;
  return respondWithTibiaData(() => fetchWorld(name), {
    scope: 'world.get',
    resource: 'world',
    context: { name },
  });
}
