import { motion, useReducedMotion } from 'motion/react'

// Adaptado do BlurText do React Bits: revela palavra a palavra, uma única vez, no hero.
export function BlurText({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduceMotion = useReducedMotion()
  const words = text.split(' ')

  if (reduceMotion) return <>{text}</>

  return (
    <span className="blur-text">
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <motion.span
          aria-hidden="true"
          className="blur-word"
          key={`${word}-${index}`}
          initial={{ filter: 'blur(10px)', opacity: 0, y: '0.35em' }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: delay + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
          {index < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </span>
  )
}
