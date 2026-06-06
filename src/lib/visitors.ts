import { unstable_cache } from 'next/cache'

import { redis } from './redis'

const KST_OFFSET_MS = 9 * 60 * 60 * 1000
// 자정 전환 시점에 키가 잠깐 겹쳐도 데이터가 유실되지 않도록 이틀치 보존 후 자동 만료
const VISITOR_SET_TTL_SECONDS = 60 * 60 * 48

function getTodayDateKey(): string {
  const kstNow = new Date(Date.now() + KST_OFFSET_MS)
  const dateString = kstNow.toISOString().slice(0, 10)
  return `visitors:${dateString}`
}

/**
 * 오늘(KST) 방문자를 Redis Set에 기록한다.
 * Set은 동일 멤버를 다시 추가해도 크기가 늘지 않으므로, 같은 방문자의 재방문은 자동으로 1명으로 집계된다.
 */
export async function recordVisitor(visitorId: string): Promise<void> {
  if (!redis) return

  const key = getTodayDateKey()
  await redis.sadd(key, visitorId)
  await redis.expire(key, VISITOR_SET_TTL_SECONDS)
}

/**
 * 오늘(KST) 방문한 고유 방문자 수를 반환한다.
 * Redis 미설정 시 0을 반환하며, 60초 동안 결과를 캐싱해 페이지 요청마다 Redis를 조회하지 않는다.
 */
export const getTodayVisitorCount = unstable_cache(
  async (): Promise<number> => {
    if (!redis) return 0

    const key = getTodayDateKey()
    return redis.scard(key)
  },
  ['today-visitor-count'],
  { revalidate: 60 }
)
