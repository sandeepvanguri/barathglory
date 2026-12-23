import { createApp } from './app.js'
import { config } from './config/env.js'

const server = createApp()

server.listen(config.port, config.host, () => {
  console.log(
    `BharatGlory backend running at http://${config.host}:${config.port} (${config.nodeEnv})`,
  )
})

function shutdown(signal) {
  console.log(`Received ${signal}. Shutting down gracefully...`)
  server.close(() => {
    process.exit(0)
  })
  setTimeout(() => process.exit(1), 5000).unref()
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
