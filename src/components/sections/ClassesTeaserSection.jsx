import maximizeIcon from '../../assets/img/services/maximize.svg'
import pauseIcon from '../../assets/img/services/pause.svg'
import pinIcon from '../../assets/img/services/pin.svg'
import { ROUTES } from '../../constants/routes.js'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import styles from './ClassesTeaserSection.module.css'

// Each icon is drawn as a CSS mask, so it takes the text color (see the CSS file)
const maskStyle = (icon) => ({ '--mask-image': `url("${icon}")` })

/*
 * Services page, last section: a short pitch for the online classes with a link
 * to the Classes page. Under the text, a decorative video progress bar: pause
 * icon, a playhead that crosses the line as you scroll, and a full-screen icon.
 */
export function ClassesTeaserSection() {
  return (
    <section className={styles.classes} aria-labelledby="classes-teaser-title">
      <div className={styles.inner}>
        <h2 id="classes-teaser-title" className={styles.title}>
          Clases
        </h2>
        <p className={styles.text}>
          Se ofrecen clases online pregrabadas diseñadas para transformar por completo tu técnica de maquillaje y
          peinado. Cada sesión es una guía profesional llena de tips exclusivos y secretos del sector que cambiarán tu
          forma de prepararte. Los videos se adquieren de manera individual, permitiéndote pausar, retroceder y
          practicar cada detalle las veces que lo necesites.
        </p>

        <div className={styles.player} aria-hidden="true">
          <span className={`${styles.icon} ${styles.pause}`} style={maskStyle(pauseIcon)} />
          <span className={styles.line}>
            <span className={styles.playhead} style={maskStyle(pinIcon)} />
          </span>
          <span className={`${styles.icon} ${styles.maximize}`} style={maskStyle(maximizeIcon)} />
        </div>

        <ButtonLink to={ROUTES.CLASSES} className={styles.button}>
          ¡Me interesa!
        </ButtonLink>
      </div>
    </section>
  )
}
