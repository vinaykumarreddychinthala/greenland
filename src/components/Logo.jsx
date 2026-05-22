import { motion } from 'framer-motion'
import logoImg from '../assets/Logo.png'
import hoverSound from '../assets/hover.aac'
import clickSound from '../assets/click.mpeg'
import vaultSound from '../assets/Vault Door Open and Close - Sound Effect.mp3'
import { useState, useEffect, useRef } from 'react'

export default function Logo({ isHovering, setIsHovering, toggleWaitlist, showWaitlist, onEntranceComplete, onSpinChange }) {
  const [hasEntered, setHasEntered] = useState(true)
  const [isFastSpinning, setIsFastSpinning] = useState(false)
  const [slowSpinKey, setSlowSpinKey] = useState(0)
  const [audioUnlocked, setAudioUnlocked] = useState(false)
  const hoverAudioRef = useRef(null)
  const clickAudioRef = useRef(null)
  const vaultAudioRef = useRef(null)

  useEffect(() => {
    hoverAudioRef.current = new Audio(hoverSound)
    clickAudioRef.current = new Audio(clickSound)
    vaultAudioRef.current = new Audio(vaultSound)
    vaultAudioRef.current.currentTime = 22

    let unlocked = false
    const unlock = () => {
      if (unlocked) return
      unlocked = true
      setAudioUnlocked(true)
      ;[hoverAudioRef.current, clickAudioRef.current, vaultAudioRef.current].forEach(audio => {
        if (audio) {
          audio.play().then(() => {
            audio.pause()
            audio.currentTime = 0
          }).catch(() => {})
        }
      })
      document.removeEventListener('pointerdown', unlock)
      document.removeEventListener('keydown', unlock)
      document.removeEventListener('touchstart', unlock)
      document.removeEventListener('wheel', unlock)
    }
    
    document.addEventListener('pointerdown', unlock)
    document.addEventListener('keydown', unlock)
    document.addEventListener('touchstart', unlock)
    document.addEventListener('wheel', unlock)

    return () => {
      document.removeEventListener('pointerdown', unlock)
      document.removeEventListener('keydown', unlock)
      document.removeEventListener('touchstart', unlock)
      document.removeEventListener('wheel', unlock)
    }
  }, [])

  useEffect(() => {
    if (audioUnlocked && isHovering && !showWaitlist && !isFastSpinning && hoverAudioRef.current) {
      hoverAudioRef.current.currentTime = 0
      hoverAudioRef.current.play().catch(() => {})
    }
  }, [audioUnlocked])

  useEffect(() => {
    onEntranceComplete()
  }, [])

  const getAnimateProps = () => {
    if (!hasEntered) return { x: 0, scale: 1, opacity: 1 }
    if (showWaitlist) return { x: 0, y: 0, scale: 1.6 }
    if (isHovering) return { x: 0, scale: 1.1 }
    return { x: 0, scale: 1 }
  }

  const getTransitionProps = () => {
    if (!hasEntered) return { duration: 2.5, ease: "easeOut" }
    if (showWaitlist) return { scale: { duration: 1.2, ease: "easeOut" } }
    return { type: "spring", stiffness: 100, damping: 20 }
  }

  const getInnerAnimate = () => {
    if (!hasEntered) return { rotate: 0 } 
    if (isFastSpinning) return { rotate: 1080 }
    if (showWaitlist) return { rotate: 360 }
    if (isHovering) return { rotate: 30 }
    return { rotate: 0 }
  }

  const getInnerTransition = () => {
    if (!hasEntered) return { duration: 2.5, ease: "easeOut" }
    if (isFastSpinning) return { rotate: { duration: 1.5, ease: "easeInOut" } }
    if (showWaitlist) return { rotate: { duration: 8, repeat: Infinity, ease: "linear" } }
    return { type: "spring", stiffness: 100, damping: 20 }
  }

  const handleClick = () => {
    if (!hasEntered || isFastSpinning) return
    if (!showWaitlist) {
      setIsFastSpinning(true)
      onSpinChange?.(true)
      if (vaultAudioRef.current) {
        vaultAudioRef.current.currentTime = 23
        vaultAudioRef.current.play().catch(() => {})
        setTimeout(() => {
          if (vaultAudioRef.current) {
            vaultAudioRef.current.pause()
            vaultAudioRef.current.currentTime = 23
          }
        }, 1500)
      }
      setTimeout(() => {
        setIsFastSpinning(false)
        onSpinChange?.(false)
        setSlowSpinKey(k => k + 1)
        toggleWaitlist()
      }, 1500)
    } else {
      toggleWaitlist()
    }
  }

  return (
    <div className="logo-wrapper">
      <motion.div
        className="logo-container-inner"
        initial={{ x: 0, opacity: 1 }}
        animate={getAnimateProps()}
        transition={getTransitionProps()}
        onHoverStart={() => {
          if (hasEntered && !showWaitlist && !isFastSpinning) {
            setIsHovering(true)
            if (hoverAudioRef.current) {
              hoverAudioRef.current.currentTime = 0
              hoverAudioRef.current.play().catch(() => {
              })
            }
          }
        }}
        onHoverEnd={() => {
          if (hasEntered && !showWaitlist) {
            setIsHovering(false)
            if (hoverAudioRef.current) {
              hoverAudioRef.current.pause()
              hoverAudioRef.current.currentTime = 0
            }
          }
        }}
        onClick={handleClick}
        style={{ 
          width: '100%', 
          height: '100%', 
          perspective: 1000, 
          transformStyle: 'preserve-3d',
          cursor: hasEntered ? 'pointer' : 'default'
        }}
      >
        <motion.div
          key={slowSpinKey}
          initial={{ rotate: 0 }}
          animate={getInnerAnimate()}
          transition={getInnerTransition()}
          style={{ width: '100%', height: '100%' }}
        >
          <img
            src={logoImg}
            alt="INFIVARA Logo"
            className="infinity-logo"
          />
        </motion.div>
      </motion.div>

      <div className="waitlist-controls">
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
          <motion.button 
            className="wl-btn"
            initial={{ x: 0, opacity: 0 }}
            animate={{ 
              x: showWaitlist ? -550 : 0, 
              opacity: showWaitlist ? 1 : 0,
              pointerEvents: showWaitlist ? "auto" : "none"
            }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
             <span style={{ fontSize: '10px' }}>●</span> Join Waitlist
          </motion.button>
        </div>

        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
          <motion.button 
            className="wl-btn"
            initial={{ x: 0, opacity: 0 }}
            animate={{ 
              x: showWaitlist ? 550 : 0,
              opacity: showWaitlist ? 1 : 0,
              pointerEvents: showWaitlist ? "auto" : "none"
            }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore <span style={{ fontSize: '16px' }}>→</span>
          </motion.button>
        </div>
      </div>
    </div>
  )
}