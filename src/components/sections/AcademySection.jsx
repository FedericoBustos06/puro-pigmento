import { useState } from 'react'
import bodyPaintingPoster from '../../assets/img/classes/body-painting.webp'
import easyHairstylePoster from '../../assets/img/classes/easy-hairstyle.webp'
import frecklesPoster from '../../assets/img/classes/freckles.webp'
import hairIcon from '../../assets/img/classes/hair.svg'
import hairWavesPoster from '../../assets/img/classes/hair-waves.webp'
import makeupIcon from '../../assets/img/classes/makeup.svg'
import academyLogo from '../../assets/img/landing/academy-logo.svg'
import bodyPaintingVideo from '../../assets/video/classes/body-painting.mp4'
import easyHairstyleVideo from '../../assets/video/classes/easy-hairstyle.mp4'
import frecklesVideo from '../../assets/video/classes/freckles.mp4'
import hairWavesVideo from '../../assets/video/classes/hair-waves.mp4'
import { Carousel } from '../ui/Carousel.jsx'
import { LessonCard } from '../ui/LessonCard.jsx'
import { VideoPlayer } from '../ui/VideoPlayer.jsx'
import styles from './AcademySection.module.css'

// The player only shows the start of each class, then invites to the new platform
const PREVIEW_SECONDS = 30

// What each class teaches; the card and the player show it as a tag
const CATEGORY_LABELS = {
  makeup: 'Maquillaje',
  hair: 'Peinado',
}

// The carousel shows each lesson's category icon instead of a plain dot
const CATEGORY_ICONS = {
  makeup: makeupIcon,
  hair: hairIcon,
}

/*
 * Previews of upcoming classes. These are vertical 720×1280 reels for now (shown with black
 * bars at the sides); the real classes will be recorded horizontally.
 * Durations and levels are placeholders until the real classes exist.
 */
const LESSONS = [
  {
    id: 'hair-waves',
    title: 'Ondas con buclera',
    category: 'hair',
    duration: '20 min',
    level: 'Inicial',
    video: hairWavesVideo,
    poster: hairWavesPoster,
  },
  {
    id: 'freckles',
    title: 'Recrear pecas',
    category: 'makeup',
    duration: '15 min',
    level: 'Inicial',
    video: frecklesVideo,
    poster: frecklesPoster,
  },
  {
    id: 'easy-hairstyle',
    title: 'Peinado fácil con trenzas',
    category: 'hair',
    duration: '25 min',
    level: 'Intermedio',
    video: easyHairstyleVideo,
    poster: easyHairstylePoster,
  },
  {
    id: 'body-painting',
    title: 'Maquillaje artístico',
    category: 'makeup',
    duration: '35 min',
    level: 'Avanzado',
    video: bodyPaintingVideo,
    poster: bodyPaintingPoster,
  },
]

/*
 * Classes page, a single section: academy logo, an announcement that the online classes
 * are being prepared (they will have their own platform), a looping carousel of
 * 3:2 video previews of upcoming topics (a click opens them with sound in a player), and the (not yet available) enrollment button.
 */
export function AcademySection() {
  // One position shared by the carousel and the player: changing lesson in the player
  // moves the carousel too, so closing it leaves you on the lesson you were watching
  const [currentIndex, setCurrentIndex] = useState(0)
  // The player lives here, outside the carousel, so its clicks and drags never reach
  // the carousel's swipe handling
  const [isPlayerOpen, setIsPlayerOpen] = useState(false)
  const currentLesson = LESSONS[currentIndex]

  // Wrap around, like the carousel: before the first comes the last
  function changeLesson(step) {
    setCurrentIndex((index) => (index + step + LESSONS.length) % LESSONS.length)
  }

  return (
    <section className={styles.academy} aria-labelledby="academy-title">
      <div className={styles.intro}>
        <h1 id="academy-title" className={styles.logo}>
          <img src={academyLogo} alt="Estudio Puro Pigmento" width="764" height="388" />
        </h1>

        <div className={styles.announcement}>
          <p className={styles.kicker}>En preparación</p>
          <p className={styles.lead}>Estoy creando mis clases online</p>
          <p className={styles.text}>
            Muy pronto vas a poder aprender maquillaje y peinado a tu ritmo, en una plataforma propia.
          </p>
        </div>
      </div>

      <Carousel
        label="Adelanto de las clases"
        className={styles.carousel}
        index={currentIndex}
        onIndexChange={setCurrentIndex}
        dotIcons={LESSONS.map((lesson) => CATEGORY_ICONS[lesson.category])}
      >
        {LESSONS.map(({ id, category, ...lesson }, index) => (
          <LessonCard
            key={id}
            id={id}
            {...lesson}
            tag={CATEGORY_LABELS[category]}
            tagVariant={category}
            onOpen={() => {
              setCurrentIndex(index)
              setIsPlayerOpen(true)
            }}
          />
        ))}
      </Carousel>

      {/* Enrollment isn't open yet: a disabled button instead of a link */}
      <button type="button" className={styles.soon} disabled>
        <svg className={styles.soonIcon} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Próximamente
      </button>

      {isPlayerOpen && (
        <VideoPlayer
          title={currentLesson.title}
          video={currentLesson.video}
          poster={currentLesson.poster}
          onClose={() => setIsPlayerOpen(false)}
          onPrevious={() => changeLesson(-1)}
          onNext={() => changeLesson(1)}
          counter={`${CATEGORY_LABELS[currentLesson.category]} · ${currentIndex + 1} de ${LESSONS.length}`}
          maxDuration={PREVIEW_SECONDS}
          endScreen={
            <>
              <p className={styles.endKicker}>Ver más en</p>
              <img className={styles.endLogo} src={academyLogo} alt="Estudio Puro Pigmento" width="764" height="388" />
              <p className={styles.endNote}>Muy pronto</p>
            </>
          }
        />
      )}
    </section>
  )
}
