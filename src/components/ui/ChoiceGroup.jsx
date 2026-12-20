import styles from './ChoiceGroup.module.css'

// Group of radio buttons (pick one) or checkboxes (pick many) shown as pills.
// The <fieldset> + <legend> make screen readers read the question before each option.
// `selected` is a string for radios and an array for checkboxes.
export function ChoiceGroup({ legend, hint, type = 'radio', name, options, selected, onChange }) {
  const isSelected = (value) => (type === 'radio' ? selected === value : selected.includes(value))

  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>
        {legend}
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
            />
            <span className={styles.pill}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
