import http from 'node:http'
import { config as defaultConfig } from './config/env.js'
import { createContactController } from './controllers/contactController.js'
import { createCorsMiddleware } from './middleware/cors.js'
import { applySecurityHeaders } from './middleware/securityHeaders.js'
import { createRouter } from './routes/contactRoutes.js'
import { createEnquiryStore } from './services/enquiryStore.js'
import { HttpError, sendError } from './utils/http.js'

export function createRequestHandler(overrides = {}) {
  const config = { ...defaultConfig, ...overrides.config }
  const enquiryStore = overrides.enquiryStore || createEnquiryStore(config.dataFile)
  const controller = createContactController({ config, enquiryStore })
  const handleCors = createCorsMiddleware(config.allowedOrigins)
  const routeRequest = createRouter({ controller, config })

  return async function handleRequest(req, res) {
    applySecurityHeaders(res)

    if (handleCors(req, res)) {
      return
    }

    let pathname = '/'
    try {
      const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
      pathname = requestUrl.pathname.replace(/\/+$/, '') || '/'
    } catch {
      sendError(res, 400, 'Invalid request URL.')
      return
    }

    try {
      const matched = await routeRequest(req, res, pathname)
      if (!matched) {
        sendError(res, 404, `Route not found: ${req.method} ${pathname}`)
      }
    } catch (error) {
      if (error instanceof HttpError) {
        sendError(res, error.statusCode, error.message, error.details)
        return
      }

      console.error('Unhandled server error:', error)
      sendError(res, 500, 'An unexpected server error occurred.')
    }
  }
}

export function createApp(overrides = {}) {
  return http.createServer(createRequestHandler(overrides))
}
