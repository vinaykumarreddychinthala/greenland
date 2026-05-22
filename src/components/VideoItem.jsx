import { motion, useMotionValue, useTransform, animate as motionAnimate } from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function VideoItem({ video, position, index, isHovering, onVideoClick }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const isFirstRender = useRef(true)

  // Scale based on distance from center (the logo / "sun")
  // Closer to center = larger, farther = smaller
  const scale = useTransform([x, y], ([latestX, latestY]) => {
    const distance = Math.sqrt(latestX * latestX + latestY * latestY)
    const maxDist = 600
    const minScale = 1.0
    const maxScale = 1.8
    return minScale + (maxScale - minScale) * Math.max(0, 1 - distance / maxDist)
  })

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      // Videos emerge from center (logo) and spread to triangle positions
      motionAnimate(x, position.x, { duration: 2.0, ease: 'easeOut' })
      motionAnimate(y, position.y, { duration: 2.0, ease: 'easeOut' })
      return
    }
    // Subsequent triangular position changes
    motionAnimate(x, position.x, { duration: 3, ease: 'easeInOut' })
    motionAnimate(y, position.y, { duration: 3, ease: 'easeInOut' })
  }, [position.x, position.y])

  return (
    <motion.div
      className="video-container"
      onClick={() => onVideoClick(video)}
      initial={{ opacity: 0 }}
      animate={{
        opacity: isHovering ? 0 : 1,
        pointerEvents: isHovering ? 'none' : 'auto',
      }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      style={{ x, y, scale }}
      transition={{
        opacity: { duration: 0.6 },
      }}
    >
      <video
        src={video.src}
        autoPlay
        loop
        muted
        playsInline
        className="rotating-video"
      />
    </motion.div>
  )
}