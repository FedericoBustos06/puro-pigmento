import styles from './ChoiceGroup.module.css'

// Group of radio buttons (pick one) or checkboxes (pick many) shown as pills.
// The <fieldset> + <legend> make screen readers read the question before each option.
// `selected` is a string for radios and an array for checkboxes.
// `required` only makes sense for radios: the browser then asks to pick one before submitting.
export function ChoiceGroup({ legend, hint, type = 'radio', name, options, selected, onChange, required = false }) {
  const isSelected = (value) => (type === 'radio' ? selected === value : selected.includes(value))

  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>
        <span>
          {legend}
          {required && <span aria-hidden="true"> *</span>}
        </span>
        {hint && <span className={styles.hint}>{hint}</span>}
      </legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.value} className={styles.option}>
            {/* The real input is hidden visually; the pill around it shows its state */}
            <input
              className={`visually-hidden ${styles.input}`}
              type={type}
              name={name}
              value={option.value}
              checked={isSelected(option.value)}
              onChange={onChange}
              required={required}
            />
            <span className={styles.pill}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
