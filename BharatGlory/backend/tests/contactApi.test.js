import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { createApp } from '../src/app.js'

describe('BharatGlory Contact API', () => {
  let tempDir
  let server
  let baseUrl

  const startServer = async (extraConfig = {}) => {
    tempDir = await mkdtemp(path.join(os.tmpdir(), 'bharatglory-test-'))
    const dataFile = path.join(tempDir, 'enquiries.json')

    server = createApp({
      config: {
        dataFile,
        allowedOrigins: ['http://localhost:3000'],
        rateLimitWindowMs: 60_000,
        rateLimitMax: 5,
        adminApiKey: 'test-secret-key',
        webhookUrl: '',
        ...extraConfig,
      },
    })

    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
    const { port } = server.address()
    baseUrl = `http://127.0.0.1:${port}`
  }

  beforeEach(async () => {
    await startServer()
  })

  afterEach(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve))
    }
    if (tempDir) {
      await rm(tempDir, { recursive: true, force: true })
    }
  })

  it('returns service health on GET /api/health', async () => {
    const res = await fetch(`${baseUrl}/api/health`)
    const body = await res.json()

    assert.equal(res.status, 200)
    assert.equal(body.status, 'ok')
    assert.equal(body.service, 'bharatglory-backend')
  })

  it('returns contact details on GET /api/contact/info', async () => {
    const res = await fetch(`${baseUrl}/api/contact/info`)
    const body = await res.json()

    assert.equal(res.status, 200)
    assert.equal(body.success, true)
    assert.equal(body.contact.email, 'eshankmishra8@gmail.com')
    assert.equal(body.contact.phone, '+91 99898 35981')
    assert.equal(body.contact.phones.length, 3)
    assert.equal(body.contact.departureCity, 'Round trip from Hyderabad')
  })

  it('validates and persists a contact enquiry', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Aarav Sharma',
        email: 'aarav@example.com',
        phone: '+91 XXX-XXX-XXXX',
        month: 'October',
        group: '3–5 travellers',
        journeyType: 'River & ritual',
        interest: 'Sunrise boat ride and evening Ganga Aarti.',
      }),
    })

    const body = await res.json()
    assert.equal(res.status, 201)
    assert.equal(body.success, true)
    assert.match(body.enquiry.referenceCode, /^BG-[A-F0-9]{6}$/)
    assert.ok(body.mailtoHref.startsWith('mailto:eshankmishra8@gmail.com?'))

    const listRes = await fetch(`${baseUrl}/api/contact`, {
      headers: { Authorization: 'Bearer test-secret-key' },
    })
    const listBody = await listRes.json()
    assert.equal(listRes.status, 200)
    assert.equal(listBody.count, 1)
    assert.equal(listBody.enquiries[0].email, 'aarav@example.com')
    assert.equal(listBody.enquiries[0].journeyType, 'River & ritual')
  })

  it('rejects invalid enquiry fields with 400 and field errors', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'A',
        email: 'not-an-email',
      }),
    })

    const body = await res.json()
    assert.equal(res.status, 400)
    assert.equal(body.success, false)
    assert.ok(body.details.name)
    assert.ok(body.details.email)
  })

  it('ignores honeypot submissions without storing them', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bot User',
        email: 'bot@example.com',
        website: 'https://spam.example.com',
      }),
    })

    assert.equal(res.status, 201)

    const listRes = await fetch(`${baseUrl}/api/contact`, {
      headers: { Authorization: 'Bearer test-secret-key' },
    })
    const listBody = await listRes.json()
    assert.equal(listBody.count, 0)
  })

  it('protects GET /api/contact with Bearer token', async () => {
    const unauth = await fetch(`${baseUrl}/api/contact`)
    assert.equal(unauth.status, 401)
  })

  it('handles CORS preflight cleanly', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'OPTIONS',
      headers: { Origin: 'http://localhost:3000' },
    })
    assert.equal(res.status, 204)
    assert.equal(res.headers.get('access-control-allow-origin'), 'http://localhost:3000')
  })

  it('returns 429 when rate limit is exceeded', async () => {
    for (let i = 0; i < 5; i += 1) {
      const r = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Guest', email: `guest${i}@example.com` }),
      })
      assert.equal(r.status, 201)
    }

    const blocked = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Guest', email: 'blocked@example.com' }),
    })
    assert.equal(blocked.status, 429)
  })
})
