import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import styles from './BackgroundVideo.module.css'

/*
 * Decorative looping video that fills its parent (the parent needs `position: relative`),
 * with a visible pause/play button. It only plays while it's on screen, so videos in
 * hidden carousel panels don't use battery or data.
 * People who prefer less motion see the poster until they press play.
 */
export function BackgroundVideo({ src, poster, label, className = '' }) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion)
  const [isVisible, setIsVisible] = useState(false)
  const videoRef = useRef(null)

  // Watch whether the video is on screen (also horizontally, inside a carousel)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting))
    observer.observe(videoRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (isPlaying && isVisible) {
      // The browser can block autoplay (e.g. battery saver): fall back to the poster
      video.play().catch(() => setIsPlaying(false))
    } else {
      video.pause()
    }
  }, [isPlaying, isVisible])

  return (
    <>
      <video
        ref={videoRef}
        className={`${styles.video} ${className}`}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        disableRemotePlayback
        x-webkit-airplay="deny"
        preload="none"
        aria-hidden="true"
      />
      <button
        type="button"
        className={styles.playButton}
        onClick={() => setIsPlaying((playing) => !playing)}
        aria-label={`${isPlaying ? 'Pausar' : 'Reproducir'} video: ${label}`}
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
    </>
  )
}
