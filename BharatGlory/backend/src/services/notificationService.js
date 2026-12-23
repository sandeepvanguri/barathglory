export function buildMailtoHref(contactEmail, enquiry) {
  const subjectText = enquiry.journeyType
    ? `Journey enquiry (${enquiry.journeyType}) from ${enquiry.name}`
    : `Varanasi journey enquiry from ${enquiry.name}`

  const lines = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    enquiry.phone ? `Phone: ${enquiry.phone}` : null,
    enquiry.journeyType ? `Journey interest: ${enquiry.journeyType}` : null,
    `Preferred month: ${enquiry.month || 'Not specified'}`,
    `Group size: ${enquiry.group || 'Not specified'}`,
    `Interests: ${enquiry.interest || 'Not specified'}`,
  ].filter(Boolean)

  const subject = encodeURIComponent(subjectText)
  const body = encodeURIComponent(lines.join('\n'))
  return `mailto:${contactEmail}?subject=${subject}&body=${body}`
}

export async function dispatchWebhookNotification(webhookUrl, enquiry) {
  if (!webhookUrl) {
    return { delivered: false, skipped: true }
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'contact.enquiry.created',
        referenceCode: enquiry.referenceCode,
        createdAt: enquiry.createdAt,
        enquiry,
      }),
      signal: AbortSignal.timeout(5000),
    })
    return { delivered: response.ok, status: response.status }
  } catch (error) {
    console.warn('Webhook notification failed:', error.message)
    return { delivered: false, error: error.message }
  }
}
