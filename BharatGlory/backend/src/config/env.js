import { existsSync, readFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const BACKEND_ROOT = path.resolve(__dirname, '..', '..')

function loadDotEnv(filePath) {
  if (!existsSync(filePath)) return

  const content = readFileSync(filePath, 'utf8')
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue

    const separatorIndex = line.indexOf('=')
    if (separatorIndex === -1) continue

    const key = line.slice(0, separatorIndex).trim()
    let value = line.slice(separatorIndex + 1).trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    if (key && !(key in process.env)) {
      process.env[key] = value
    }
  }
}

loadDotEnv(path.join(BACKEND_ROOT, '.env'))

function parseInteger(value, fallback) {
  const parsed = Number.parseInt(value ?? '', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

function parseOrigins(value) {
  if (!value) {
    return ['http://localhost:3000', 'http://127.0.0.1:3000']
  }

  return value
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)
}

const rawDataFile =
  process.env.DATA_FILE ||
  (process.env.VERCEL
    ? path.join(os.tmpdir(), 'bharatglory-enquiries.json')
    : 'data/enquiries.json')

export const config = {
  port: parseInteger(process.env.PORT, 5000),
  host: process.env.HOST || '127.0.0.1',
  nodeEnv: process.env.NODE_ENV || 'development',
  allowedOrigins: parseOrigins(process.env.ALLOWED_ORIGINS),
  dataFile: path.isAbsolute(rawDataFile)
    ? rawDataFile
    : path.resolve(BACKEND_ROOT, rawDataFile),
  contactEmail: process.env.CONTACT_EMAIL || 'eshankmishra8@gmail.com',
  contactPhone: process.env.CONTACT_PHONE || '+91 99898 35981',
  contactPhoneHref: process.env.CONTACT_PHONE_HREF || '+919989835981',
  contactPhones: [
    { display: '+91 99898 35981', href: '+919989835981' },
    { display: '+91 70132 84847', href: '+917013284847' },
    { display: '+91 76800 44380', href: '+917680044380' },
  ],
  rateLimitWindowMs: parseInteger(process.env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000),
  rateLimitMax: parseInteger(process.env.RATE_LIMIT_MAX, 20),
  maxBodyBytes: 32 * 1024,
  webhookUrl: (process.env.CONTACT_WEBHOOK_URL || '').trim(),
  adminApiKey: (process.env.ADMIN_API_KEY || '').trim(),
}
