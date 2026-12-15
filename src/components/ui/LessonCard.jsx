import { useEffect, useRef, useState } from 'react'
import styles from './LessonCard.module.css'

/*
 * Lesson preview: a muted video that starts paused, like a thumbnail.
 * With a mouse it plays while the pointer is over the card and rewinds when it leaves.
 * On touch screens and with the keyboard, the round button plays and pauses it.
 */
export function LessonCard({ id, title, duration, level, video, poster }) {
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

  // Only a real mouse: a finger tap also fires pointer events, and the button handles touch
  function handlePointerEnter(event) {
    if (event.pointerType === 'mouse') setIsPlaying(true)
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== 'mouse') return
    setIsPlaying(false)
    videoRef.current.currentTime = 0 // back to the start, so it looks like a preview again
  }

  return (
    <article
      className={styles.card}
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
        preload="none"
        aria-hidden="true"
      />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.info}>
        <h2 id={`lesson-${id}`} className={styles.title}>
          {title}
        </h2>
        <p className={styles.meta}>
          {duration} · {level}
        </p>
      </div>

      <button
        type="button"
        className={styles.playButton}
        onClick={() => setIsPlaying((playing) => !playing)}
        aria-label={`${isPlaying ? 'Pausar' : 'Reproducir'} adelanto: ${title}`}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
            <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
          </svg>
        )}
      </button>
    </article>
  )
}
