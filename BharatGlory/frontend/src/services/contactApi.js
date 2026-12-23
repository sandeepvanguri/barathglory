const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

function buildUrl(path) {
  return `${API_BASE_URL}${path}`
}

export function buildMailtoFallback(contactEmail, formData) {
  const subjectText = formData.journeyType
    ? `Journey enquiry (${formData.journeyType}) from ${formData.name}`
    : `Varanasi journey enquiry from ${formData.name}`

  const lines = [
    `Name: ${formData.name}`,
    `Email: ${formData.email}`,
    formData.phone ? `Phone: ${formData.phone}` : null,
    formData.journeyType ? `Journey interest: ${formData.journeyType}` : null,
    `Preferred month: ${formData.month || 'Not specified'}`,
    `Group size: ${formData.group || 'Not specified'}`,
    `Interests: ${formData.interest || 'Not specified'}`,
  ].filter(Boolean)

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(lines.join('\n'))}`
}

export async function fetchContactInfo() {
  const response = await fetch(buildUrl('/api/contact/info'), {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error('Failed to load contact details.')
  }

  const data = await response.json()
  return data.contact
}

export async function submitContactEnquiry(payload) {
  let response
  try {
    response = await fetch(buildUrl('/api/contact'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })
  } catch {
    const error = new Error(
      'Unable to reach the contact server right now. You can send your enquiry directly by email below.',
    )
    error.isNetworkError = true
    throw error
  }

  const body = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(
      body?.error || 'Could not submit your enquiry. Please try again.',
    )
    error.status = response.status
    error.details = body?.details || null
    throw error
  }

  return body
}
