import { useState } from 'react'
import { FOUND_BY_OPTIONS, SERVICE_OPTIONS } from '../../constants/contactForm.js'
import { sendContactEmail } from '../../services/emailService.js'
import { ChoiceGroup } from '../ui/ChoiceGroup.jsx'
import { TextField } from '../ui/TextField.jsx'
import styles from './ContactForm.module.css'

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  foundBy: [],
}

const STATUS_MESSAGES = {
  sending: 'Enviando tu mensaje…',
  success: '¡Gracias! Tu mensaje llegó. Te voy a responder a la brevedad.',
  error: 'No se pudo enviar el mensaje. Probá de nuevo en un rato o escribime por Instagram.',
}

// Contact page form: collects the visitor's data and sends it by email with EmailJS
export function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  // 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle')

  // One handler for every text field and the radios: the input's `name` says which key to update
  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  // Checkboxes keep a list: add the value when checked, remove it when unchecked
  function handleFoundByChange(event) {
    const { value, checked } = event.target
    setFormData((current) => ({
      ...current,
      foundBy: checked ? [...current.foundBy, value] : current.foundBy.filter((item) => item !== value),
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('sending')

    try {
      await sendContactEmail(formData)
      setStatus('success')
      setFormData(INITIAL_FORM)
    } catch (error) {
      console.error('Contact form could not be sent:', error)
      setStatus('error')
    }
  }

  const isSending = status === 'sending'

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <p className={styles.required}>Los campos con * son obligatorios.</p>

      <div className={styles.grid}>
        <TextField
          label="Nombre"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          autoComplete="given-name"
          required
        />
        <TextField
          label="Apellido"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          autoComplete="family-name"
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />
        <TextField
          label="Teléfono"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          autoComplete="tel"
        />
      </div>

      <ChoiceGroup
        legend="¿Qué servicio buscás?"
        name="service"
        options={SERVICE_OPTIONS}
        selected={formData.service}
        onChange={handleChange}
      />

      <TextField
        label="Mensaje"
        name="message"
        multiline
        rows={6}
        value={formData.message}
        onChange={handleChange}
        hint="Si es para un evento, contame la fecha y la zona."
        required
      />

      <ChoiceGroup
        legend="¿Cómo me encontraste?"
        hint="Podés elegir más de una opción."
        type="checkbox"
        name="foundBy"
        options={FOUND_BY_OPTIONS}
        selected={formData.foundBy}
        onChange={handleFoundByChange}
      />

      <div className={styles.footer}>
        <button className={styles.submit} type="submit" disabled={isSending}>
          {isSending ? 'Enviando…' : 'Enviar mensaje'}
        </button>

        {/* Always in the page, so screen readers announce each new status when it changes */}
        <p className={`${styles.status} ${styles[status] ?? ''}`} role="status">
          {STATUS_MESSAGES[status] ?? ''}
        </p>
      </div>
    </form>
  )
}
