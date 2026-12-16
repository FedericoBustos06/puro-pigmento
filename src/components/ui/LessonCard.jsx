import { useEffect, useRef, useState } from 'react'
import styles from './LessonCard.module.css'

/*
 * Lesson preview: a muted video that starts paused, like a thumbnail.
 * With a mouse it plays while the pointer is over the card and resets when it leaves.
 * A click or tap (or Enter on the keyboard) calls onOpen, which opens the full player.
 * Optional tag (e.g. "Maquillaje") in the top corner; tagVariant picks its look
 * ("makeup" pink, "hair" light), so categories differ by color too, not only by text.
 */
export function LessonCard({ id, title, duration, level, video, poster, tag, tagVariant, onOpen }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const element = videoRef.current
    if (isPlaying) {
      // The browser can refuse to play (e.g. battery saver): stay on the poster
      element.play().catch(() => setIsPlaying(false))
    } else {
      element.pause()
    }
  }, [isPlaying])

  // Only a real mouse: a finger tap also fires pointer events
  function handlePointerEnter(event) {
    if (event.pointerType === 'mouse') setIsPlaying(true)
  }

  function stopPreview() {
    setIsPlaying(false)
    // Reset the video: it shows its poster again (rewinding would show the first frame instead)
    videoRef.current.load()
  }

  function handlePointerLeave(event) {
    if (event.pointerType === 'mouse') stopPreview()
  }

  function handleOpen() {
    stopPreview()
    onOpen()
  }

  return (
    <article
      className={`${styles.card} ${isPlaying ? styles.isPlaying : ''}`}
      aria-labelledby={`lesson-${id}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <video
        ref={videoRef}
        className={styles.video}
        src={video}
        poster={poster}
        muted
        loop
        playsInline
        disableRemotePlayback
        x-webkit-airplay="deny"
        preload="none"
        aria-hidden="true"
      />
      <div className={styles.overlay} aria-hidden="true" />

      {tag && <p className={`${styles.tag} ${styles[tagVariant] ?? ''}`}>{tag}</p>}

      <div className={styles.info}>
        <h2 id={`lesson-${id}`} className={styles.title}>
          {title}
        </h2>
        <p className={styles.meta}>
          {duration} · {level}
        </p>
      </div>

      {/* Covers the whole card, so a click anywhere on it opens the player */}
      <button type="button" className={styles.open} onClick={handleOpen} aria-label={`Ver adelanto con sonido: ${title}`} />
    </article>
  )
}
