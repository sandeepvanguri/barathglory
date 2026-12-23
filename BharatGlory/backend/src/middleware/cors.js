export function createCorsMiddleware(allowedOrigins) {
  const allowedSet = new Set(allowedOrigins)

  return function handleCors(req, res) {
    const requestOrigin = req.headers.origin

    if (requestOrigin) {
      const normalized = requestOrigin.replace(/\/+$/, '')
      if (allowedSet.has('*') || allowedSet.has(normalized)) {
        res.setHeader('Access-Control-Allow-Origin', requestOrigin)
        res.setHeader('Vary', 'Origin')
      }
    }

    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

    if (req.method === 'OPTIONS') {
      res.writeHead(204)
      res.end()
      return true
    }

    return false
  }
}
