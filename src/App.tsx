import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { IntroScreen } from './screens/IntroScreen'
import { RevealScreen } from './screens/RevealScreen'
import { EmailScreen } from './screens/EmailScreen'
import { FinalScreen } from './screens/FinalScreen'

type Step = 'intro' | 'reveal' | 'email' | 'final'

export default function App() {
  const [step, setStep] = useState<Step>('intro')
  const [email, setEmail] = useState('')

  return (
    <div className="min-h-dvh bg-steam-bg bg-[radial-gradient(circle_at_50%_0%,rgba(102,192,244,0.08),transparent_60%)] font-display">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {step === 'intro' && <IntroScreen onNext={() => setStep('reveal')} />}
          {step === 'reveal' && (
            <RevealScreen onNext={() => setStep('email')} onBack={() => setStep('intro')} />
          )}
          {step === 'email' && (
            <EmailScreen
              onNext={(value) => {
                setEmail(value)
                setStep('final')
              }}
              onBack={() => setStep('reveal')}
            />
          )}
          {step === 'final' && <FinalScreen email={email} onBack={() => setStep('email')} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
