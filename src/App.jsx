import { useState, useRef } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useMotionValue, useAnimationFrame } from 'framer-motion'
import Navbar from './components/Navbar'
import Features from './components/Features'
import video1 from './assets/1.mp4'
import video2 from './assets/2.mp4'
import video3 from './assets/3.mp4'
import logoImg from './assets/Logo.png'
import './App.css'
import './components/Features.css'


function Home() {
  const navigate = useNavigate()
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [showWaitlist, setShowWaitlist] = useState(false)
  const [frontVideoIndex, setFrontVideoIndex] = useState(-1)
  const [logoRotation, setLogoRotation] = useState(0)
  const [logoScale, setLogoScale] = useState(1)
  const [logoTransition, setLogoTransition] = useState({ type: "spring", stiffness: 100, damping: 20 })
  const logoHoverCountRef = useRef(0)

  const carouselRotateY = useMotionValue(0)
  const rotationRef = useRef(0)
  const frontVideoIndexRef = useRef(-1)

  // ── Animation: ALWAYS running, never pauses ──
  useAnimationFrame((_, delta) => {
    const currentAngle = ((rotationRef.current % 360) + 360) % 360
    const frontAngles = [0, 240, 120]

    // Slow near centre, fast between (original logic)
    let minDist = 180
    for (const fa of frontAngles) {
      let dist = Math.abs(currentAngle - fa)
      if (dist > 180) dist = 360 - dist
      if (dist < minDist) minDist = dist
    }
    const t = Math.min(minDist / 60, 1)
    const speedFactor = 0.25 + 1.75 * t
    rotationRef.current += 22 * speedFactor * (delta / 1000)
    carouselRotateY.set(rotationRef.current)

    // Detect which card is closest to front
    const angle = ((rotationRef.current % 360) + 360) % 360
    let closestVideo = -1
    let closestDist = 20
    for (let i = 0; i < 3; i++) {
      let dist = Math.abs(angle - frontAngles[i])
      if (dist > 180) dist = 360 - dist
      if (dist < closestDist) { closestDist = dist; closestVideo = i }
    }
    if (frontVideoIndexRef.current !== closestVideo) {
      frontVideoIndexRef.current = closestVideo
      setFrontVideoIndex(closestVideo)
    }
  })

  const videos = [
    { src: video1, key: 'video1' },
    { src: video2, key: 'video2' },
    { src: video3, key: 'video3' },
  ]

  const angleStep = 360 / videos.length

  return (
    <div className="app-container home-page">
      {!selectedVideo && <Navbar />}

      <div className="hero-stage">
        {/* ── Text centered at middle ── */}
        {!showWaitlist && (
          <div className="hero-heading">
            <h1 className="main-title">INFIVARA</h1>
            <motion.img 
              className="hero-logo" 
              src={logoImg} 
              alt="Infivara logo" 
              style={{ pointerEvents: 'auto' }}
              animate={{ rotate: logoRotation, scale: logoScale }}
              transition={logoTransition}
              onHoverStart={() => {
                logoHoverCountRef.current += 1;
                setLogoScale(1.1);
                if (logoHoverCountRef.current % 2 === 0) {
                  setLogoRotation(prev => prev + 720);
                  setLogoTransition({ type: "tween", duration: 0.8, ease: "easeInOut" });
                } else {
                  setLogoRotation(prev => prev + 35);
                  setLogoTransition({ type: "spring", stiffness: 100, damping: 20 });
                }
              }}
              onHoverEnd={() => {
                setLogoScale(1);
                if (logoHoverCountRef.current % 2 !== 0) {
                  setLogoRotation(prev => prev - 35);
                  setLogoTransition({ type: "spring", stiffness: 100, damping: 20 });
                }
              }}
            />
          </div>
        )}

        {/* ── Videos orbiting around text ── */}
        {!showWaitlist && (
          <div className="carousel-layer">
            <motion.div
              className="carousel-3d-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="carousel-3d"
                style={{ rotateX: -8, rotateY: carouselRotateY }}
              >
                {videos.map((video, index) => {
                  const isFront = frontVideoIndex === index
                  const isSide = frontVideoIndex !== -1 && !isFront
                  return (
                    <div
                      key={video.key}
                      className="carousel-item"
                      style={{
                        transform: `rotateY(${index * angleStep}deg) translateZ(285px)`,
                        // Dim side cards so front feels above everything
                        filter: isSide ? 'brightness(0.45) blur(0.5px)' : 'brightness(1)',
                        transition: 'filter 0.35s ease',
                      }}
                    >
                      <div
                        className="video-card"
                        onClick={() => setSelectedVideo(video)}
                      >
                        <video
                          src={video.src}
                          autoPlay loop muted playsInline
                          className="rotating-video"
                        />
                        <div className="video-shine" />
                        <AnimatePresence>
                          {isFront && (
                            <motion.div
                              key="play-btn"
                              className="front-play-btn"
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.6 }}
                              transition={{ duration: 0.35 }}
                            />
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            </motion.div>
          </div>
        )}

        {/* ── Buttons — positioned at bottom ── */}
        {!showWaitlist && (
          <div className="hero-actions">
            <p className="hero-subtext">"Where Love And Life Never Ends"</p>
            <div className="hero-buttons">
              <button className="hero-btn hero-btn-outline" type="button">
                Join Waitlist
              </button>
              <button
                className="hero-btn hero-btn-solid"
                type="button"
                onClick={() => navigate('/features')}
              >
                Explore
              </button>
            </div>
          </div>
        )}

      </div>

      {/* ── Fullscreen playback ── */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="fullscreen-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="fullscreen-video-wrapper">
              <button className="close-btn" onClick={() => setSelectedVideo(null)}>✕</button>
              <video
                src={selectedVideo.src}
                className="fullscreen-video"
                controls autoPlay
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}


function ServicesPage() {
  return (
    <div className="app-container">
      <Navbar />
      <Features />
    </div>
  )
}


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<ServicesPage />} />
    </Routes>
  )
}

export default App