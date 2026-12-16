import styles from './ServiceCard.module.css'

/*
 * A service as a photo card: the photo fills the card and the text sits at the
 * bottom, over a dark gradient so it reads on any photo.
 * `children` is the description (one or more <p>).
 */
export function ServiceCard({ id, kicker, title, image, alt, children }) {
  const titleId = `service-${id}`

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <img src={image} alt={alt} loading="lazy" className={styles.image} />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.kicker}>{kicker}</p>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        <div className={styles.text}>{children}</div>
      </div>
    </article>
  )
}
