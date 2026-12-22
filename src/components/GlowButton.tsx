import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GlowButtonProps {
  children: ReactNode
  icon?: ReactNode
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit'
  className?: string
}

export function GlowButton({
  children,
  icon,
  onClick,
  disabled,
  type = 'button',
  className = '',
}: GlowButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={`group relative flex w-full min-h-[52px] items-center justify-center gap-2 rounded-xl
        bg-gradient-to-r from-steam-blue to-[#4a9bd8] px-6 py-4 text-base font-bold tracking-wide text-steam-bg
        shadow-[0_0_24px_rgba(102,192,244,0.35)] transition-shadow duration-200
        active:shadow-[0_0_12px_rgba(102,192,244,0.25)]
        disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${className}`}
    >
      {icon}
      {children}
    </motion.button>
  )
}
