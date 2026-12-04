import emailjs from '@emailjs/browser';

const isConfiguredValue = (value) =>
  Boolean(value && typeof value === 'string' && value.trim() && !value.includes('REPLACE_WITH'));

/**
 * Submit a business enquiry via the configured REST contact endpoint
 * (REACT_APP_CONTACT_API_URL) or the project's EmailJS integration.
 * Never returns success if delivery fails or credentials are missing.
 */
export async function submitContactEnquiry({
  fullName,
  email,
  company,
  phone,
  service,
  enquiryType,
  message,
}) {
  const apiUrl = process.env.REACT_APP_CONTACT_API_URL?.trim();

  const payload = {
    from_name: fullName.trim(),
    from_email: email.trim(),
    reply_to: email.trim(),
    company: company.trim(),
    phone: phone.trim(),
    service: service.trim(),
    enquiry_type: enquiryType || 'General business enquiry',
    message: `[Service: ${service.trim()}]\n\n${message.trim()}`,
  };

  // Optional backend REST endpoint if configured in environment
  if (isConfiguredValue(apiUrl)) {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let detail = '';
      try {
        const data = await response.json();
        detail = data?.error || data?.message || '';
      } catch {
        // Ignore JSON parse errors on error bodies
      }
      throw new Error(detail || `Enquiry request failed (HTTP ${response.status}).`);
    }

    return { channel: 'api' };
  }

  // Default integration: EmailJS configured via environment variables
  const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
  const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

  if (
    !isConfiguredValue(serviceId) ||
    !isConfiguredValue(templateId) ||
    !isConfiguredValue(publicKey)
  ) {
    throw new Error(
      'Contact delivery is not configured yet. Please set REACT_APP_EMAILJS_* or REACT_APP_CONTACT_API_URL in .env, or email sales@ei8.in directly.'
    );
  }

  const result = await emailjs.send(serviceId, templateId, payload, { publicKey });
  if (result?.status && result.status >= 400) {
    throw new Error(result.text || 'Email delivery service rejected the enquiry.');
  }

  return { channel: 'emailjs', status: result?.status || 200 };
}
