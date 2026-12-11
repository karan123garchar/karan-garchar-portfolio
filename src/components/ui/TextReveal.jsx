import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function TextReveal({
  text,
  className = '',
  delay = 0.15,
  stagger = 0.032,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {words.map((word, wordIndex) => {
        const previousChars = words
          .slice(0, wordIndex)
          .reduce((acc, w) => acc + w.length + 1, 0);

        return (
          <span key={`${word}-${wordIndex}`} className="mr-[0.26em] inline-flex overflow-hidden">
            {word.split('').map((char, charIndex) => {
              const globalIndex = previousChars + charIndex;
              return (
                <motion.span
                  key={`${char}-${charIndex}`}
                  aria-hidden="true"
                  className="inline-block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: delay + globalIndex * stagger,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
