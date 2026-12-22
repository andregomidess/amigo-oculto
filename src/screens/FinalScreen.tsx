import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, MessageCircle, PartyPopper } from 'lucide-react'
import { GlowButton } from '../components/GlowButton'
import { ProgressBar } from '../components/ProgressBar'
import { FloatingParticles } from '../components/FloatingParticles'
import { config } from '../config'

export function FinalScreen({ email, onBack }: { email: string; onBack: () => void }) {
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    const text = encodeURIComponent(config.buildWhatsappMessage(email))
    const url = `https://wa.me/${config.whatsappNumber}?text=${text}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 safe-top safe-bottom">
      <FloatingParticles />

      <button
        onClick={onBack}
        aria-label="Voltar"
        className="absolute left-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full text-steam-text/60 active:bg-white/5"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <div className="relative z-10 mb-8 w-full max-w-xs">
        <ProgressBar step={4} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex w-full max-w-sm flex-col items-center text-center"
      >
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 shadow-[0_0_30px_rgba(52,211,153,0.25)]">
          <PartyPopper className="h-10 w-10 text-emerald-400" />
        </div>

        <span className="mb-3 text-xs font-bold tracking-[0.25em] text-emerald-400">QUASE LÁ!</span>

        <h1 className="mb-3 text-xl font-bold leading-snug text-white">
          Seu presente está sendo preparado.
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-steam-text">
          Agora é só enviar a mensagem no WhatsApp!
        </p>

        <GlowButton onClick={handleSend} icon={<MessageCircle className="h-5 w-5" />}>
          ENVIAR PELO WHATSAPP
        </GlowButton>

        {sent && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-5 text-xs leading-relaxed text-steam-text/70"
          >
            Agora é só apertar <span className="font-semibold text-steam-blue">"Enviar"</span> dentro
            do WhatsApp para concluir.
          </motion.p>
        )}
      </motion.div>
    </div>
  )
}
