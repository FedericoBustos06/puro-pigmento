import { useEffect, useRef, useState } from 'react'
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

// The form is split in three short steps; the order goes from what she cares about most to personal data
const STEPS = ['El servicio', 'Tu consulta', 'Tus datos']
const LAST_STEP = STEPS.length - 1

const STATUS_MESSAGES = {
  sending: 'Enviando tu mensaje…',
  success: '¡Gracias! Tu mensaje llegó. Te voy a responder a la brevedad.',
  error: 'No se pudo enviar el mensaje. Probá de nuevo en un rato o escribime por Instagram.',
}

// Contact page form: three steps, sent by email with EmailJS on the last one
export function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [step, setStep] = useState(0)
  // 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle')

  // When the step changes, focus moves to its title so keyboard and screen reader users start
  // reading the new step (otherwise focus would be lost on a button that no longer exists)
  const stepTitleRef = useRef(null)
  const hasChangedStep = useRef(false)
  useEffect(() => {
    if (!hasChangedStep.current) return
    stepTitleRef.current?.focus()
  }, [step])

  function goToStep(nextStep) {
    hasChangedStep.current = true
    setStep(nextStep)
  }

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

  // Only the current step's fields are in the page, so the browser's built-in validation
  // (required, type="email") checks just this step before "Siguiente" or "Enviar" runs
  async function handleSubmit(event) {
    event.preventDefault()

    if (step < LAST_STEP) {
      setStatus('idle') // a new message starts: hide the previous success or error
      goToStep(step + 1)
      return
    }

    setStatus('sending')
    try {
      await sendContactEmail(formData)
      setStatus('success')
      setFormData(INITIAL_FORM)
      goToStep(0)
    } catch (error) {
      console.error('Contact form could not be sent:', error)
      setStatus('error')
    }
  }

  const isSending = status === 'sending'
  const isLastStep = step === LAST_STEP

  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-labelledby="contact-step-title">
      {/* Progress: done steps are filled, the current one is outlined */}
      <ol className={styles.progress}>
        {STEPS.map((label, index) => (
          <li
            key={label}
            className={`${styles.progressItem} ${index < step ? styles.done : ''} ${index === step ? styles.current : ''}`}
            aria-current={index === step ? 'step' : undefined}
          >
            <span className={styles.progressDot} aria-hidden="true">
              {index + 1}
            </span>
            <span className={styles.progressLabel}>{label}</span>
          </li>
        ))}
      </ol>

      <h2 id="contact-step-title" className={styles.stepTitle} ref={stepTitleRef} tabIndex={-1}>
        <span className={styles.stepCount}>
          Paso {step + 1} de {STEPS.length}
        </span>
        {STEPS[step]}
      </h2>

      {step === 0 && (
        <ChoiceGroup
          legend="¿Qué servicio buscás?"
          name="service"
          options={SERVICE_OPTIONS}
          selected={formData.service}
          onChange={handleChange}
          required
        />
      )}

      {step === 1 && (
        <TextField
          label="Contame qué necesitás"
          name="message"
          multiline
          rows={6}
          value={formData.message}
          onChange={handleChange}
          hint="Si es para un evento, sumá la fecha y la zona."
          required
        />
      )}

      {step === 2 && (
        <>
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
            legend="¿Cómo me encontraste?"
            hint="Podés elegir más de una opción."
            type="checkbox"
            name="foundBy"
            options={FOUND_BY_OPTIONS}
            selected={formData.foundBy}
            onChange={handleFoundByChange}
          />
        </>
      )}

      <p className={styles.required}>Los campos con * son obligatorios.</p>

      <div className={styles.actions}>
        {step > 0 && (
          <button className={styles.back} type="button" onClick={() => goToStep(step - 1)} disabled={isSending}>
            Volver
          </button>
        )}
        <button className={styles.submit} type="submit" disabled={isSending}>
          {isLastStep ? (isSending ? 'Enviando…' : 'Enviar mensaje') : 'Siguiente'}
        </button>
      </div>

      {/* Always in the page, so screen readers announce each new status when it changes */}
      <p className={`${styles.status} ${styles[status] ?? ''}`} role="status">
        {STATUS_MESSAGES[status] ?? ''}
      </p>
    </form>
  )
}
