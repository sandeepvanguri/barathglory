import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const isWindows = process.platform === 'win32'
const npmCmd = isWindows ? 'npm.cmd' : 'npm'

const services = [
  { name: 'backend', cwd: path.join(rootDir, 'backend'), script: 'dev' },
  { name: 'frontend', cwd: path.join(rootDir, 'frontend'), script: 'dev' },
]

const children = []
let shuttingDown = false

function prefixStream(stream, label, target) {
  let buffer = ''
  stream.on('data', (chunk) => {
    buffer += chunk.toString()
    const lines = buffer.split(/\r?\n/)
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      if (line.length > 0) {
        target.write(`[${label}] ${line}\n`)
      }
    }
  })
  stream.on('end', () => {
    if (buffer.length > 0) {
      target.write(`[${label}] ${buffer}\n`)
    }
  })
}

function stopAll(exitCode = 0) {
  if (shuttingDown) return
  shuttingDown = true

  for (const child of children) {
    if (child.exitCode === null && !child.killed) {
      if (isWindows && child.pid) {
        spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
          stdio: 'ignore',
        })
      } else {
        child.kill('SIGTERM')
      }
    }
  }

  setTimeout(() => process.exit(exitCode), 250).unref()
}

for (const service of services) {
  const child = spawn(npmCmd, ['run', service.script], {
    cwd: service.cwd,
    shell: isWindows,
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  children.push(child)
  prefixStream(child.stdout, service.name, process.stdout)
  prefixStream(child.stderr, service.name, process.stderr)

  child.on('error', (error) => {
    console.error(`[${service.name}] failed to start:`, error.message)
    stopAll(1)
  })

  child.on('exit', (code) => {
    if (!shuttingDown) {
      console.log(`[${service.name}] exited with code ${code ?? 0}`)
      stopAll(code ?? 0)
    }
  })
}

process.on('SIGINT', () => stopAll(0))
process.on('SIGTERM', () => stopAll(0))
