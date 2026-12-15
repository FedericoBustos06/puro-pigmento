import { useEffect, useRef, useState } from 'react'
import styles from './LessonCard.module.css'

/*
 * Lesson preview: a muted video that starts paused, like a thumbnail.
 * With a mouse it plays while the pointer is over the card and rewinds when it leaves.
 * On touch screens (no hover) a tap on the card plays it and another tap pauses it.
 */
export function LessonCard({ id, title, duration, level, video, poster }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)
  const pointerTypeRef = useRef('mouse')

  useEffect(() => {
    const element = videoRef.current
    if (isPlaying) {
      // The browser can refuse to play (e.g. battery saver): stay on the poster
      element.play().catch(() => setIsPlaying(false))
    } else {
      element.pause()
    }
  }, [isPlaying])

  // Only a real mouse: a finger tap also fires pointer events, and taps are handled on click
  function handlePointerEnter(event) {
    if (event.pointerType === 'mouse') setIsPlaying(true)
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== 'mouse') return
    setIsPlaying(false)
    // Reset the video: it shows its poster again (rewinding would show the first frame instead)
    videoRef.current.load()
  }

  // Remember what started the click: a mouse click shouldn't toggle (hover already plays it)
  function handlePointerDown(event) {
    pointerTypeRef.current = event.pointerType
  }

  function handleClick() {
    if (pointerTypeRef.current !== 'mouse') setIsPlaying((playing) => !playing)
  }

  return (
    <article
      className={`${styles.card} ${isPlaying ? styles.isPlaying : ''}`}
      aria-labelledby={`lesson-${id}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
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
    </article>
  )
}
