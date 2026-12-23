let handlerPromise

module.exports = async function handler(req, res) {
  if (!handlerPromise) {
    handlerPromise = import('../BharatGlory/backend/src/app.js').then((mod) =>
      mod.createRequestHandler(),
    )
  }

  const handleRequest = await handlerPromise
  return handleRequest(req, res)
}
