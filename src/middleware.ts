import { NextResponse } from 'next/server'
import type { NextFetchEvent, NextRequest } from 'next/server'

import { recordVisitor } from '@/lib/visitors'

const VISITOR_COOKIE_NAME = 'visitor_id'
const VISITOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1년

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const response = NextResponse.next()

  let visitorId = request.cookies.get(VISITOR_COOKIE_NAME)?.value

  if (!visitorId) {
    visitorId = crypto.randomUUID()
    response.cookies.set(VISITOR_COOKIE_NAME, visitorId, {
      maxAge: VISITOR_COOKIE_MAX_AGE,
      httpOnly: true,
      sameSite: 'lax',
    })
  }

  // 응답을 막지 않도록 방문자 기록은 백그라운드에서 처리한다.
  event.waitUntil(recordVisitor(visitorId))

  return response
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
