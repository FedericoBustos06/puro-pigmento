import { useEffect, useRef, useState } from 'react'
import styles from './VideoPlayer.module.css'

// Where the chosen volume is kept, so every video (and the next visit) starts with it
const VOLUME_STORAGE_KEY = 'video-player-volume'

// { volume: 0..1, muted: boolean }, or null if nothing saved yet (or storage is blocked)
function readSavedVolume() {
  try {
    return JSON.parse(localStorage.getItem(VOLUME_STORAGE_KEY))
  } catch {
    return null
  }
}

function saveVolume(volume, muted) {
  try {
    localStorage.setItem(VOLUME_STORAGE_KEY, JSON.stringify({ volume, muted }))
  } catch {
    // Private mode or storage disabled: the volume just isn't remembered
  }
}

// 75 seconds → "1:15"
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${rest}`
}

/*
 * Video player in a modal <dialog>: big video with sound and our own controls
 * (play/pause, progress, time, mute and volume, full screen). It opens when mounted
 * and calls onClose when closed (close button, Escape or a click on the backdrop).
 * showModal() gives us the backdrop, focus trapping and Escape for free.
 * Optional: maxDuration (seconds) stops it there, as if the video ended at that point,
 * and endScreen is shown over the video when it ends (with a button to watch it again).
 */
export function VideoPlayer({ title, video, poster, onClose, maxDuration = Infinity, endScreen = null }) {
  const dialogRef = useRef(null)
  const frameRef = useRef(null)
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [hasEnded, setHasEnded] = useState(false)

  // Open as a modal, apply the saved volume and start playing: the click that opened it
  // lets the sound play. No cleanup: closing here would fire onClose (StrictMode runs
  // effects twice in development), and unmounting removes the dialog anyway.
  useEffect(() => {
    const dialog = dialogRef.current
    const element = videoRef.current
    if (!dialog.open) dialog.showModal()
    const saved = readSavedVolume()
    if (saved) {
      element.volume = saved.volume
      element.muted = saved.muted
    }
    element.play().catch(() => {})
  }, [])

  useEffect(() => {
    const updateFullscreen = () => setIsFullscreen(document.fullscreenElement === frameRef.current)
    document.addEventListener('fullscreenchange', updateFullscreen)
    return () => document.removeEventListener('fullscreenchange', updateFullscreen)
  }, [])

  function togglePlay() {
    const element = videoRef.current
    if (hasEnded) {
      replay()
    } else if (element.paused) {
      element.play().catch(() => {})
    } else {
      element.pause()
    }
  }

  function replay() {
    const element = videoRef.current
    element.currentTime = 0
    setHasEnded(false)
    element.play().catch(() => {})
  }

  // duration is the shorter of the real length and the limit, so the controls only show that
  function handleLoadedMetadata(event) {
    setDuration(Math.min(event.target.duration, maxDuration))
  }

  // Past the limit (timeupdate fires a few times per second): stop and show the end screen
  function handleTimeUpdate(event) {
    const element = event.target
    if (element.currentTime >= maxDuration) {
      element.pause()
      element.currentTime = maxDuration
      setHasEnded(true)
    }
    setCurrentTime(Math.min(element.currentTime, maxDuration))
  }

  function handleSeek(event) {
    videoRef.current.currentTime = Number(event.target.value)
    // Going back from the end screen leaves it, so the video can be played from there
    if (Number(event.target.value) < duration) setHasEnded(false)
  }

  function toggleMute() {
    const element = videoRef.current
    element.muted = !element.muted
    // Unmuting after dragging the volume to 0 would still be silent: bring some back
    if (!element.muted && element.volume === 0) element.volume = 0.5
  }

  // Every change (slider, mute button, or the saved one being applied) updates the
  // controls and is saved for the next video
  function handleVolumeChange(event) {
    const { volume: newVolume, muted } = event.target
    setIsMuted(muted)
    setVolume(newVolume)
    saveVolume(newVolume, muted)
  }

  function handleVolume(event) {
    const element = videoRef.current
    element.volume = Number(event.target.value)
    element.muted = element.volume === 0
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else if (frameRef.current.requestFullscreen) {
      frameRef.current.requestFullscreen()
    } else {
      // iPhone Safari can only put the <video> itself in full screen
      videoRef.current.webkitEnterFullscreen?.()
    }
  }

  // A click on the backdrop lands on the <dialog> itself (the content is inside it)
  function handleDialogClick(event) {
    if (event.target === dialogRef.current) dialogRef.current.close()
  }

  const progress = duration ? (currentTime / duration) * 100 : 0
  const volumeLevel = isMuted ? 0 : volume

  return (
    <dialog ref={dialogRef} className={styles.player} aria-label={title} onClose={onClose} onClick={handleDialogClick}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <button type="button" className={styles.iconButton} onClick={() => dialogRef.current.close()} aria-label="Cerrar">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div ref={frameRef} className={styles.frame}>
        <div className={styles.screen}>
          <video
            ref={videoRef}
            className={styles.video}
            src={video}
            poster={poster}
            playsInline
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setHasEnded(true)}
            onVolumeChange={handleVolumeChange}
          />
          {/* Big play button while paused; the video stays clickable around it */}
          {!isPlaying && !hasEnded && (
            <button type="button" className={styles.bigPlay} onClick={togglePlay} aria-label="Reproducir">
              <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
              </svg>
            </button>
          )}

          {hasEnded && (
            <div className={styles.endScreen}>
              {endScreen}
              <button type="button" className={styles.replay} onClick={replay}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Volver a ver
              </button>
            </div>
          )}
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.iconButton} onClick={togglePlay} aria-label={isPlaying ? 'Pausar' : 'Reproducir'}>
            {isPlaying ? (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
                <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
              </svg>
            )}
          </button>

          <input
            type="range"
            className={`${styles.range} ${styles.progress}`}
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            style={{ '--fill': `${progress}%` }}
            aria-label="Progreso del video"
            aria-valuetext={`${formatTime(currentTime)} de ${formatTime(duration)}`}
          />

          <span className={styles.time}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <button type="button" className={styles.iconButton} onClick={toggleMute} aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}>
            {isMuted || volume === 0 ? (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                <path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>

          {/* Phones control the volume with their own buttons (iPhone ignores it), so tablet up only */}
          <input
            type="range"
            className={`${styles.range} ${styles.volume}`}
            min="0"
            max="1"
            step="0.05"
            value={volumeLevel}
            onChange={handleVolume}
            style={{ '--fill': `${volumeLevel * 100}%` }}
            aria-label="Volumen"
          />

          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
          >
            {isFullscreen ? (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </dialog>
  )
}
