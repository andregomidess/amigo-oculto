import { motion } from 'framer-motion'
import { Gamepad2, Trophy, Sparkles, Star } from 'lucide-react'

const ICONS = [Gamepad2, Trophy, Sparkles, Star]

interface Particle {
  Icon: typeof Gamepad2
  left: string
  delay: number
  duration: number
  size: number
}

const PARTICLES: Particle[] = Array.from({ length: 8 }, (_, i) => ({
  Icon: ICONS[i % ICONS.length],
  left: `${8 + i * 12}%`,
  delay: i * 0.6,
  duration: 7 + (i % 3),
  size: 16 + (i % 3) * 6,
}))

export function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute text-steam-blue/20"
          style={{ left: p.left, top: '110%' }}
          animate={{ top: ['110%', '-10%'], opacity: [0, 0.5, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <p.Icon size={p.size} />
        </motion.div>
      ))}
    </div>
  )
}
