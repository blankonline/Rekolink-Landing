import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { useRef, Fragment } from 'react';

interface ScrollRevealTextProps {
  text: string;
  highlight?: string;
  position?: 'left' | 'center' | 'right';
  delay?: number;
  theme?: 'dark' | 'light';
}

export function ScrollRevealText({ text, highlight, position = 'center', delay = 0, theme = 'dark' }: ScrollRevealTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0.2, 0.4, 0.6, 0.8], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0.2, 0.4, 0.6, 0.8], [0.85, 1, 1, 0.85]);

  const isDark = theme === 'dark';
  const words = text.split(' ');

  return (
    <div
      ref={ref}
      className="relative py-24 flex items-center justify-center px-8 overflow-hidden"
      style={{ background: isDark ? '#0A0A0A' : '#FAFAFA' }}
    >
      {/* Main content */}
      <motion.div style={{ scale }} className="relative max-w-4xl text-center z-10">
        {/* Top divider */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay }}
        >
          <div className="flex gap-2 items-center">
            <motion.div
              className="w-12 h-px"
              style={{
                background: `linear-gradient(to right, transparent, ${isDark ? 'rgba(140,165,143,0.4)' : 'rgba(140,165,143,0.5)'})`,
              }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: delay + 0.2 }}
            />
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: '#8CA58F', boxShadow: isDark ? '0 0 8px rgba(140,165,143,0.4)' : 'none' }}
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.4, delay: delay + 0.4 }}
            />
            <motion.div
              className="w-12 h-px"
              style={{
                background: `linear-gradient(to left, transparent, ${isDark ? 'rgba(140,165,143,0.4)' : 'rgba(140,165,143,0.5)'})`,
              }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: delay + 0.2 }}
            />
          </div>
        </motion.div>

        {/* Text with word-by-word reveal */}
        <div className="relative">
          <motion.div
            style={{
              fontSize: 'clamp(24px, 3.5vw, 48px)',
              lineHeight: '135%',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: isDark ? 'rgba(250,250,250,0.7)' : '#2A2A2A',
            }}
          >
            {words.map((word, i) => {
              const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
              const cleanHighlight = highlight?.toLowerCase().replace(/[.,!?]/g, '') || '';
              const highlightWords = cleanHighlight.split(' ');
              const isHighlightWord = highlightWords.includes(cleanWord);
              const isFirstHighlightWord = isHighlightWord && cleanWord === highlightWords[0];

              if (isHighlightWord && !isFirstHighlightWord) return null;

              if (isFirstHighlightWord) {
                const highlightText = words
                  .filter((w) => highlightWords.includes(w.toLowerCase().replace(/[.,!?]/g, '')))
                  .join(' ');

                return (
                  <motion.span
                    key={i}
                    className="inline-block mr-3"
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    transition={{
                      duration: 0.6,
                      delay: delay + 0.4 + i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span
                      style={{
                        color: '#8CA58F',
                        fontWeight: 600,
                        textShadow: isDark ? '0 0 30px rgba(140,165,143,0.3)' : 'none',
                      }}
                    >
                      {highlightText}
                    </span>
                  </motion.span>
                );
              }

              return (
                <Fragment key={i}>
                  <motion.span
                    className="inline-block mr-3"
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    transition={{
                      duration: 0.6,
                      delay: delay + 0.4 + i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </Fragment>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom decorative dots */}
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0, y: -10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.6, delay: delay + 1.2 }}
        >
          <div className="flex gap-1.5">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 h-1 rounded-full"
                style={{
                  background: isDark ? 'rgba(140,165,143,0.3)' : 'rgba(140,165,143,0.4)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{
                  duration: 0.4,
                  delay: delay + 1.3 + i * 0.1,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
