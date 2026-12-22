import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, ShieldCheck, Unlock } from 'lucide-react'
import { GlowButton } from '../components/GlowButton'
import { ProgressBar } from '../components/ProgressBar'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function EmailScreen({
  onNext,
  onBack,
}: {
  onNext: (email: string) => void
  onBack: () => void
}) {
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)

  const isValid = EMAIL_REGEX.test(email.trim())

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (isValid) onNext(email.trim())
  }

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
        <ProgressBar step={3} />
      </div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex w-full max-w-sm flex-col items-center text-center"
        noValidate
      >
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-steam-blue/30 bg-steam-bg-light">
          <Mail className="h-8 w-8 text-steam-blue" />
        </div>

        <h1 className="mb-3 text-xl font-bold text-white">Para onde enviamos seu presente?</h1>

        <p className="mb-8 text-sm leading-relaxed text-steam-text">
          Informe o e-mail associado à sua conta Steam.
        </p>

        <div className="w-full">
          <input
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            placeholder="seuemail@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            className="min-h-[52px] w-full rounded-xl border border-white/10 bg-steam-bg-light px-4 text-base text-white placeholder:text-steam-text/40 outline-none ring-steam-blue/60 focus:border-steam-blue/50 focus:ring-2"
          />
          {touched && !isValid && (
            <p className="mt-2 text-left text-xs text-red-400">Informe um e-mail válido.</p>
          )}
        </div>

        <div className="mt-8 w-full">
          <GlowButton type="submit" disabled={!isValid} icon={<Unlock className="h-5 w-5" />}>
            ENVIAR E DESBLOQUEAR PRESENTE
          </GlowButton>
        </div>

        <p className="mt-5 flex items-center gap-1.5 text-xs text-steam-text/50">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          Não precisamos da sua senha, apenas do e-mail da sua conta Steam.
        </p>
      </motion.form>
    </div>
  )
}
