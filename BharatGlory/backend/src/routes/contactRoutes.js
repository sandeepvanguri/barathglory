import { createRateLimiter } from '../middleware/rateLimit.js'
import { sendError } from '../utils/http.js'

export function createRouter({ controller, config }) {
  const checkContactRateLimit = createRateLimiter({
    windowMs: config.rateLimitWindowMs,
    max: config.rateLimitMax,
  })

  return async function routeRequest(req, res, pathname) {
    if (pathname === '/api/health') {
      if (req.method !== 'GET') {
        sendError(res, 405, 'Method not allowed.')
        return true
      }
      controller.handleHealthCheck(req, res)
      return true
    }

    if (pathname === '/api/contact/info') {
      if (req.method !== 'GET') {
        sendError(res, 405, 'Method not allowed.')
        return true
      }
      controller.handleGetContactInfo(req, res)
      return true
    }

    if (pathname === '/api/contact') {
      if (req.method === 'POST') {
        if (!checkContactRateLimit(req, res)) {
          return true
        }
        await controller.handleCreateEnquiry(req, res)
        return true
      }

      if (req.method === 'GET') {
        await controller.handleListEnquiries(req, res)
        return true
      }

      sendError(res, 405, 'Method not allowed.')
      return true
    }

    return false
  }
}
