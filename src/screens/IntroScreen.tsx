import { motion } from 'framer-motion'
import { Gift, Gamepad2 } from 'lucide-react'
import { GlowButton } from '../components/GlowButton'
import { FloatingParticles } from '../components/FloatingParticles'
import { config } from '../config'

export function IntroScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 safe-top safe-bottom">
      <FloatingParticles />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 flex w-full max-w-sm flex-col items-center text-center"
      >
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-steam-blue/30 bg-steam-bg-light shadow-[0_0_30px_rgba(102,192,244,0.25)]">
          <Gamepad2 className="h-10 w-10 text-steam-blue" />
        </div>

        <span className="mb-3 rounded-full border border-steam-blue/30 bg-steam-blue/10 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-steam-blue">
          SPECIAL DELIVERY
        </span>

        <h1 className="mb-3 text-2xl font-bold leading-snug text-white">
          Você tem um presente esperando por você!
        </h1>

        <p className="mb-10 text-sm leading-relaxed text-steam-text">
          Parece que alguém decidiu melhorar sua biblioteca de jogos...
        </p>

        <GlowButton onClick={onNext} icon={<Gift className="h-5 w-5" />}>
          ABRIR MEU PRESENTE
        </GlowButton>

        <p className="mt-6 text-xs text-steam-text/50">
          {config.eventName} {config.eventYear}
        </p>
      </motion.div>
    </div>
  )
}
