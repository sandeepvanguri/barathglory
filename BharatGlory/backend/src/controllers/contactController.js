import { timingSafeEqual } from 'node:crypto'
import { buildMailtoHref, dispatchWebhookNotification } from '../services/notificationService.js'
import { readJsonBody, sendError, sendJson } from '../utils/http.js'
import { validateContactEnquiry } from '../utils/validators.js'

function isAuthorized(req, expectedKey) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return false

  const token = header.slice('Bearer '.length).trim()
  const a = Buffer.from(token)
  const b = Buffer.from(expectedKey)
  if (a.length !== b.length) return false

  return timingSafeEqual(a, b)
}

export function createContactController({ config, enquiryStore }) {
  return {
    handleHealthCheck(_req, res) {
      sendJson(res, 200, {
        status: 'ok',
        service: 'bharatglory-backend',
        timestamp: new Date().toISOString(),
      })
    },

    handleGetContactInfo(_req, res) {
      sendJson(res, 200, {
        success: true,
        contact: {
          email: config.contactEmail,
          phone: config.contactPhone,
          phoneHref: config.contactPhoneHref,
          phones: config.contactPhones,
          location: 'Varanasi · Ayodhya · Prayagraj',
          departureCity: 'Round trip from Hyderabad',
          coordinates: '25.3176° N, 82.9739° E',
        },
      })
    },

    async handleCreateEnquiry(req, res) {
      const payload = await readJsonBody(req, config.maxBodyBytes)
      const result = validateContactEnquiry(payload)

      if (!result.valid) {
        sendError(
          res,
          400,
          'Please check your enquiry details and try again.',
          result.errors,
        )
        return
      }

      if (result.isSpam) {
        sendJson(res, 201, {
          success: true,
          message: 'Thank you. Your enquiry has been received.',
          enquiry: null,
        })
        return
      }

      const saved = await enquiryStore.saveEnquiry(result.data)
      await dispatchWebhookNotification(config.webhookUrl, saved)

      sendJson(res, 201, {
        success: true,
        message: 'Thank you for reaching out. Our team has received your enquiry and will respond soon.',
        enquiry: {
          id: saved.id,
          referenceCode: saved.referenceCode,
          createdAt: saved.createdAt,
          name: saved.name,
          journeyType: saved.journeyType,
        },
        mailtoHref: buildMailtoHref(config.contactEmail, saved),
      })
    },

    async handleListEnquiries(req, res) {
      if (!config.adminApiKey) {
        sendError(res, 403, 'Listing enquiries is disabled until ADMIN_API_KEY is configured.')
        return
      }

      if (!isAuthorized(req, config.adminApiKey)) {
        sendError(res, 401, 'Unauthorized.')
        return
      }

      const enquiries = await enquiryStore.listEnquiries()
      sendJson(res, 200, {
        success: true,
        count: enquiries.length,
        enquiries,
      })
    },
  }
}
