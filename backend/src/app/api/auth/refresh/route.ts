import { NextResponse, type NextRequest } from 'next/server';
import { errorResponse } from '@/lib/api-response';
import { clearSessionCookie, refreshSessionCookie, SessionRejectedError } from '@/lib/auth';
import { ErrorCode } from '@/lib/errors';
import { HttpStatus } from '@/lib/http-status';
import { logError } from '@/lib/logger';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest): Promise<NextResponse> {
  const response = NextResponse.json({ data: { refreshed: true } }, { status: HttpStatus.OK });

  try {
    await refreshSessionCookie(request, response);
    return response;
  } catch (error) {
    if (!(error instanceof SessionRejectedError)) {
      logError('auth.refresh', ErrorCode.AUTH_REFRESH_UNAVAILABLE, {}, error);
      return errorResponse(
        'Could not refresh session',
        HttpStatus.SERVICE_UNAVAILABLE,
        ErrorCode.AUTH_REFRESH_UNAVAILABLE,
      );
    }

    logError('auth.refresh', ErrorCode.AUTH_REFRESH_FAILED, { reason: error.message }, error);
    const denied = errorResponse(
      'Authentication required',
      HttpStatus.UNAUTHORIZED,
      ErrorCode.AUTH_REFRESH_FAILED,
    );
    clearSessionCookie(denied);
    return denied;
  }
}
