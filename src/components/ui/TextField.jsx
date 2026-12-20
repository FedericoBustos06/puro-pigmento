import { useId } from 'react'
import styles from './TextField.module.css'

// Labeled text input (or textarea with `multiline`). The label stays visible: a placeholder
// disappears while typing, so it can't be the only label.
export function TextField({ label, name, value, onChange, multiline = false, hint, className = '', ...props }) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className={`${styles.field} ${className}`}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <Control
        id={id}
        className={`${styles.control} ${multiline ? styles.textarea : ''}`}
        name={name}
        value={value}
        onChange={onChange}
        aria-describedby={hintId}
        {...props}
      />
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  )
}
