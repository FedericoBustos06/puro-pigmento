import academyLogo from '../../assets/img/landing/academy-logo.svg'
import styles from './AcademySection.module.css'

// Classes page intro: academy logo and the online classes pitch (the button is after the previews)
export function AcademySection() {
  return (
    <section className={styles.academy} aria-labelledby="academy-title">
      <div className={styles.content}>
        <h1 id="academy-title" className={styles.logo}>
          <img src={academyLogo} alt="Estudio Puro Pigmento" width="764" height="388" />
        </h1>

        <p className={styles.tagline}>
          <strong className={styles.highlight}>+20 clases online</strong> acceso inmediato y a tu
          ritmo – técnicas actualizadas.
        </p>
      </div>
    </section>
  )
}
