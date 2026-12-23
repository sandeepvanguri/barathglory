import { getClientIp, sendError } from '../utils/http.js'

export function createRateLimiter({ windowMs, max }) {
  const hits = new Map()

  const prune = (now) => {
    for (const [key, entry] of hits) {
      if (now >= entry.resetAt) {
        hits.delete(key)
      }
    }
  }

  return function checkRateLimit(req, res) {
    const now = Date.now()
    if (hits.size > 500) {
      prune(now)
    }

    const clientKey = getClientIp(req)
    let entry = hits.get(clientKey)

    if (!entry || now >= entry.resetAt) {
      entry = { count: 0, resetAt: now + windowMs }
      hits.set(clientKey, entry)
    }

    entry.count += 1

    const remaining = Math.max(0, max - entry.count)
    res.setHeader('X-RateLimit-Limit', String(max))
    res.setHeader('X-RateLimit-Remaining', String(remaining))
    res.setHeader('X-RateLimit-Reset', String(Math.ceil(entry.resetAt / 1000)))

    if (entry.count > max) {
      const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000))
      res.setHeader('Retry-After', String(retryAfterSeconds))
      sendError(res, 429, 'Too many enquiries submitted. Please try again shortly.')
      return false
    }

    return true
  }
}
