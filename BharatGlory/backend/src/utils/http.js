export class HttpError extends Error {
  constructor(statusCode, message, details = null) {
    super(message)
    this.name = 'HttpError'
    this.statusCode = statusCode
    this.details = details
  }
}

export function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  })
  res.end(body)
}

export function sendError(res, statusCode, message, details = null) {
  const payload = { success: false, error: message }
  if (details) {
    payload.details = details
  }
  sendJson(res, statusCode, payload)
}

export function getClientIp(req) {
  const forwardedFor = req.headers['x-forwarded-for']
  if (typeof forwardedFor === 'string' && forwardedFor.trim()) {
    return forwardedFor.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

export async function readJsonBody(req, maxBytes = 32 * 1024) {
  const contentType = req.headers['content-type'] || ''
  if (contentType && !contentType.toLowerCase().includes('application/json')) {
    throw new HttpError(415, 'Content-Type must be application/json.')
  }

  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      const trimmed = req.body.trim()
      if (!trimmed) return {}
      try {
        const parsed = JSON.parse(trimmed)
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new HttpError(400, 'Request body must be a JSON object.')
        }
        return parsed
      } catch (error) {
        if (error instanceof HttpError) throw error
        throw new HttpError(400, 'Invalid JSON payload.')
      }
    }

    if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
      return req.body
    }

    throw new HttpError(400, 'Request body must be a JSON object.')
  }

  return new Promise((resolve, reject) => {
    const chunks = []
    let receivedBytes = 0
    let finished = false

    const fail = (error) => {
      if (finished) return
      finished = true
      reject(error)
    }

    req.on('data', (chunk) => {
      receivedBytes += chunk.length
      if (receivedBytes > maxBytes) {
        req.destroy()
        fail(new HttpError(413, 'Request body is too large.'))
        return
      }
      chunks.push(chunk)
    })

    req.on('end', () => {
      if (finished) return
      finished = true

      const raw = Buffer.concat(chunks).toString('utf8').trim()
      if (!raw) {
        resolve({})
        return
      }

      try {
        const parsed = JSON.parse(raw)
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject(new HttpError(400, 'Request body must be a JSON object.'))
          return
        }
        resolve(parsed)
      } catch {
        reject(new HttpError(400, 'Invalid JSON payload.'))
      }
    })

    req.on('error', () => {
      fail(new HttpError(400, 'Unable to read request body.'))
    })
  })
}
