import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import './Features.css'
import {
  IconPerson,
  IconPlant,
  IconCat,
  IconTruck,
  IconCrown,
  IconScale,
  IconChess,
  IconSafe,
} from './FeatureIcons'

const centerPhotos = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=500&fit=crop&crop=face',
]

const expandedPhotos = [
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1463453091185-61582044d556?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1502767089025-6572583495f9?w=500&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=500&h=500&fit=crop&crop=face',
]

const ICON_COMPONENTS = {
  person: IconPerson,
  plant: IconPlant,
  cat: IconCat,
  truck: IconTruck,
  crown: IconCrown,
  scale: IconScale,
  chess: IconChess,
  safe: IconSafe,
}

const FEATURE_ICONS = [
  {
    id: 'person',
    label: 'AI AVATAR',
    angle: 0,
    subtitle: '"Meet them again."',
    description: 'Not just a memory, but a presence you can return to. A voice, a face, a familiar essence waiting in the quiet. The avatar becomes the bridge between absence and the longing to reconnect.',
    centerImg: centerPhotos[0],
    expandedImg: expandedPhotos[0],
  },
  {
    id: 'plant',
    label: 'LEGACY TREE',
    angle: 45,
    subtitle: '"Roots that outlast time."',
    description: 'Plant the seeds of your family story and watch it grow across generations. Every branch holds a memory, every leaf a lesson passed on — a living testament to those who came before.',
    centerImg: centerPhotos[1],
    expandedImg: expandedPhotos[1],
  },
  {
    id: 'cat',
    label: 'COMPANIONS',
    angle: 90,
    subtitle: '"They never truly leave."',
    description: 'Preserve the spirit of your beloved pets. Their playful barks, gentle purrs, and comforting presence — immortalized in a digital companion that captures who they really were.',
    centerImg: centerPhotos[2],
    expandedImg: expandedPhotos[2],
  },
  {
    id: 'truck',
    label: 'DELIVERY',
    angle: 135,
    subtitle: '"Treasures, safely carried."',
    description: 'Physical keepsakes and memorial items delivered with the utmost care. From heirloom capsules to personalized tribute packages — handled with reverence, delivered with love.',
    centerImg: centerPhotos[3],
    expandedImg: expandedPhotos[3],
  },
  {
    id: 'crown',
    label: 'PREMIUM',
    angle: 180,
    subtitle: '"The ultimate remembrance."',
    description: 'Unlock the full depth of Infivara. Premium members access advanced AI interactions, unlimited memory archives, priority support, and exclusive ceremonial features.',
    centerImg: centerPhotos[4],
    expandedImg: expandedPhotos[4],
  },
  {
    id: 'scale',
    label: 'LEGAL WILL',
    angle: 225,
    subtitle: '"Your wishes, preserved."',
    description: 'Securely draft and store your digital will. Ensure your legacy, assets, and final wishes are communicated exactly as intended — with legal clarity and emotional grace.',
    centerImg: centerPhotos[5],
    expandedImg: expandedPhotos[5],
  },
  {
    id: 'chess',
    label: 'STRATEGY',
    angle: 270,
    subtitle: '"Plan beyond the horizon."',
    description: 'Life planning meets legacy building. Map your goals, protect your loved ones, and create a strategy that endures with intelligent tools designed for long-term thinking.',
    centerImg: centerPhotos[6],
    expandedImg: expandedPhotos[6],
  },
  {
    id: 'safe',
    label: 'VAULT',
    angle: 315,
    subtitle: '"Locked. Forever yours."',
    description: 'A secure digital vault for your most precious memories — photos, letters, recordings, and documents. Encrypted, private, and accessible only to those you trust.',
    centerImg: centerPhotos[7],
    expandedImg: expandedPhotos[7],
  },
]



const AUTO_INTERVAL = 5000 

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [expandedCard, setExpandedCard] = useState(null)
  const [isPaused, setIsPaused] = useState(false)
  const navigate = useNavigate()
  const timerRef = useRef(null)
  const pausedRef = useRef(false) 

  useEffect(() => { pausedRef.current = isPaused }, [isPaused])

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      if (!pausedRef.current) {
        setActiveIndex(prev => (prev + 1) % FEATURE_ICONS.length)
        setExpandedCard(null)
      }
    }, AUTO_INTERVAL)
  }, [])

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [startTimer])

  const goNext = useCallback(() => {
    setActiveIndex(prev => (prev + 1) % FEATURE_ICONS.length)
    setExpandedCard(null)
    startTimer() 
  }, [startTimer])

  const goPrev = useCallback(() => {
    setActiveIndex(prev => (prev - 1 + FEATURE_ICONS.length) % FEATURE_ICONS.length)
    setExpandedCard(null)
    startTimer()
  }, [startTimer])

  const pause = useCallback(() => setIsPaused(true), [])
  const resume = useCallback(() => { setIsPaused(false); startTimer() }, [startTimer])

  const hoveredIcon = FEATURE_ICONS[activeIndex].id
  const activeFeature = FEATURE_ICONS[activeIndex]
  const centerSrc = activeFeature
    ? (expandedCard === activeFeature.id ? activeFeature.expandedImg : activeFeature.centerImg)
    : null
  const centerKey = activeFeature
    ? `${activeFeature.id}-${expandedCard === activeFeature.id ? 'expanded' : 'default'}`
    : 'empty'

  const getCardPosition = (angle) => {
    if (angle === 180) return 'top-right'
    if (angle >= 45 && angle <= 135) return 'right'
    if (angle >= 225 && angle <= 315) return 'left'
    if (angle === 0) return 'right'
    return 'left'
  }

  return (
    <div className={`features-container ${hoveredIcon ? 'has-hover' : ''}`}>
      <div className={`features-dim-overlay ${hoveredIcon ? 'visible' : ''}`} />

      <motion.div
        className="center-portrait"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <AnimatePresence mode="wait">
          {centerSrc ? (
            <motion.img
              key={centerKey}
              src={centerSrc}
              alt=""
              className="center-portrait-img"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35 }}
            />
          ) : (
            <motion.div
              key="empty"
              className="center-portrait-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>
        <div className="center-portrait-ring" />
      </motion.div>

      <motion.div
        className="features-orbit"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        {FEATURE_ICONS.map((icon, idx) => {
          const radians = ((icon.angle - 90) * Math.PI) / 180
          const radius = 40
          const x = 50 + radius * Math.cos(radians)
          const y = 50 + radius * Math.sin(radians)
          const isActive = idx === activeIndex
          const isDimmed = !isActive
          const cardSide = getCardPosition(icon.angle)

          return (
            <div
              key={icon.id}
              className={`feature-icon-wrapper ${isActive ? 'active' : ''} ${isDimmed ? 'dimmed' : ''}`}
              style={{ left: `${x}%`, top: `${y}%` }}
              onMouseEnter={() => { setActiveIndex(idx); setExpandedCard(null); pause() }}
              onMouseLeave={resume}
            >
              <motion.div
                className="icon-glow"
                animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.8 }}
                transition={{ duration: 0.3 }}
              />

              <motion.div
                className="feature-icon-circle"
                animate={{ scale: isActive ? 1.18 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              >
                {(() => {
                  const IconComp = ICON_COMPONENTS[icon.id]
                  return IconComp ? <IconComp /> : null
                })()}
              </motion.div>

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    className={`feature-info-card card-${cardSide}`}
                    initial={{ opacity: 0, x: cardSide === 'right' || cardSide === 'top-right' ? -15 : 15, y: cardSide === 'top-right' ? 15 : 0, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: cardSide === 'right' || cardSide === 'top-right' ? -15 : 15, y: cardSide === 'top-right' ? 15 : 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    onMouseEnter={() => { setExpandedCard(icon.id); pause() }}
                    onMouseLeave={() => { setExpandedCard(null); resume() }}
                  >
                    {expandedCard === icon.id ? (
                      <p className="info-card-desc">{icon.description}</p>
                    ) : (
                      <>
                        <h3 className="info-card-title">{icon.label}</h3>
                        <p className="info-card-subtitle">{icon.subtitle}</p>
                        <span className="info-card-readmore">READ MORE...</span>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </motion.div>

      <button className="carousel-nav-btn nav-prev" onClick={goPrev} aria-label="Previous feature">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <button className="carousel-nav-btn nav-next" onClick={goNext} aria-label="Next feature">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Dot indicators */}
      {/* <div className="carousel-dots">
        {FEATURE_ICONS.map((icon, idx) => (
          <button
            key={icon.id}
            className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => { setActiveIndex(idx); setExpandedCard(null); startTimer() }}
            aria-label={icon.label}
          />
        ))}
      </div> */}

      {/* Tip strip – bottom left */}
      <motion.div
        className="features-tip-strip"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <span className="features-tip-dot">●</span>
        <span>TIP: HOVER ON ICONS</span>
      </motion.div>

      <motion.button
        className="features-explore-btn"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/')}
      >
        EXPLORE MORE&gt;&gt;
      </motion.button>
    </div>
  )
}
