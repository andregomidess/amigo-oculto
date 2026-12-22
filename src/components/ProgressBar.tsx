const STEPS = 4

export function ProgressBar({ step }: { step: number }) {
  return (
    <div className="mx-auto flex w-full max-w-xs gap-1.5" aria-label={`Etapa ${step} de ${STEPS}`}>
      {Array.from({ length: STEPS }, (_, i) => (
        <div
          key={i}
          className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
            i < step ? 'bg-steam-blue' : 'bg-white/10'
          }`}
        />
      ))}
    </div>
  )
}
