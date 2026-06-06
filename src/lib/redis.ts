import { Redis } from '@upstash/redis'

import { env } from './env'

/**
 * Upstash Redis 클라이언트.
 * REST URL/TOKEN이 설정되지 않은 환경(로컬 초기 설정 전 등)에서는 null이 되며,
 * 호출하는 쪽에서 null 여부를 확인해 추적/조회를 건너뛴다.
 */
export const redis =
  env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: env.UPSTASH_REDIS_REST_URL,
        token: env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null
