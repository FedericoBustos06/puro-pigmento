import emailjs from '@emailjs/browser'

// EmailJS sends the form straight from the browser, so the site needs no backend.
// The IDs come from .env locally and from the Vercel project settings in production.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

// Sends the contact form. The keys of the object must match the {{variables}} in the EmailJS template.
export function sendContactEmail(formData) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    return Promise.reject(new Error('Missing EmailJS environment variables'))
  }

  const templateParams = {
    full_name: `${formData.firstName} ${formData.lastName}`.trim(),
    email: formData.email,
    phone: formData.phone,
    service: formData.service,
    message: formData.message,
    found_by: formData.foundBy.join(', '),
  }

  return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, { publicKey: PUBLIC_KEY })
}
