import { useEffect, useRef, useState } from 'react'
import bannerPoster from '../../assets/img/banner/banner.webp'
import bannerVideo from '../../assets/video/banner.mp4'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import styles from './HeroSection.module.css'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

// First section of the home page: full-screen video with the main title.
export function HeroSection() {
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY)
  // People who prefer less motion see the still image until they press play
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion)
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      // The browser can block autoplay (e.g. battery saver): fall back to the poster
      video.play().catch(() => setIsPlaying(false))
    } else {
      video.pause()
    }
  }, [isPlaying])

  return (
    <section className={styles.hero}>
      {/* Decorative background: the poster shows while the video loads */}
      <video
        ref={videoRef}
        className={styles.video}
        src={bannerVideo}
        poster={bannerPoster}
        muted
        loop
        playsInline
        disableRemotePlayback
        x-webkit-airplay="deny"
        preload={isPlaying ? 'auto' : 'none'}
        aria-hidden="true"
      />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <h1 className={styles.title}>
          <span className={styles.titleScript}>maquillaje y peinado</span>
          <span className={styles.titleCaps}>como herramientas de</span>
          <span className={styles.titleSerif}>expresión y profesión</span>
        </h1>

        <div className={styles.tagline}>
          <p className={styles.taglineStrong}>Servicios profesionales | Cursos presenciales y online</p>
          <p>para que aprendas, crezcas y lleves tu talento al siguiente nivel.</p>
        </div>
      </div>

      <button
        type="button"
        className={styles.playButton}
        onClick={() => setIsPlaying((playing) => !playing)}
        aria-label={isPlaying ? 'Pausar video de fondo' : 'Reproducir video de fondo'}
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
    </section>
  )
}
