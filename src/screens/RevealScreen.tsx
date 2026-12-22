import { motion } from 'framer-motion'
import { Trophy, ArrowLeft, ArrowRight } from 'lucide-react'
import { GlowButton } from '../components/GlowButton'
import { ProgressBar } from '../components/ProgressBar'

export function RevealScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 safe-top safe-bottom">
      <button
        onClick={onBack}
        aria-label="Voltar"
        className="absolute left-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full text-steam-text/60 active:bg-white/5"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <div className="mb-8 w-full max-w-xs">
        <ProgressBar step={2} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex w-full max-w-sm flex-col items-center text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.15 }}
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-steam-gold/50 bg-gradient-to-b from-steam-gold/20 to-transparent shadow-[0_0_40px_rgba(205,152,52,0.35)]"
        >
          <Trophy className="h-12 w-12 text-steam-gold" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-3 text-xs font-bold tracking-[0.25em] text-steam-gold"
        >
          ACHIEVEMENT UNLOCKED
        </motion.span>

        <h1 className="mb-3 text-2xl font-bold text-white">Você ganhou um Gift Card Steam!</h1>

        <p className="mb-10 text-sm leading-relaxed text-steam-text">
          Agora só precisamos saber para onde enviar essa surpresa.
        </p>

        <GlowButton onClick={onNext} icon={<ArrowRight className="h-5 w-5" />}>
          CONTINUAR
        </GlowButton>
      </motion.div>
    </div>
  )
}
