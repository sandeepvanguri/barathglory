const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+\d()\s-]{6,25}$/

export const ALLOWED_GROUP_SIZES = new Set([
  '',
  '1–2 travellers',
  '1-2 travellers',
  '3–5 travellers',
  '3-5 travellers',
  '6+ travellers',
])

function cleanText(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/\r\n/g, '\n').trim()
}

export function validateContactEnquiry(payload = {}) {
  const honeypot = cleanText(payload.website)
  if (honeypot) {
    return { valid: true, isSpam: true, errors: {}, data: null }
  }

  const name = cleanText(payload.name)
  const email = cleanText(payload.email)
  const phone = cleanText(payload.phone)
  const month = cleanText(payload.month)
  const group = cleanText(payload.group)
  const journeyType = cleanText(payload.journeyType)
  const interest = cleanText(payload.interest)

  const errors = {}

  if (!name) {
    errors.name = 'Please enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  } else if (name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (month.length > 60) {
    errors.month = 'Preferred month must be 60 characters or fewer.'
  }

  if (group && !ALLOWED_GROUP_SIZES.has(group)) {
    errors.group = 'Please select a valid group size option.'
  }

  if (journeyType.length > 80) {
    errors.journeyType = 'Journey preference must be 80 characters or fewer.'
  }

  if (interest.length > 2000) {
    errors.interest = 'Message must be 2000 characters or fewer.'
  }

  const valid = Object.keys(errors).length === 0

  return {
    valid,
    isSpam: false,
    errors,
    data: valid
      ? {
          name,
          email,
          phone,
          month,
          group,
          journeyType,
          interest,
        }
      : null,
  }
}
