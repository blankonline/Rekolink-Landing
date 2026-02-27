import { motion } from 'motion/react';

interface SectionDividerProps {
  variant?: 'wave' | 'gradient' | 'dots';
  theme?: 'dark' | 'light';
}

export function SectionDivider({ theme = 'dark' }: SectionDividerProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className="relative h-12 flex items-center justify-center overflow-hidden"
      style={{ background: isDark ? '#0A0A0A' : '#FAFAFA' }}
    >
      <motion.div
        className="w-48 h-px"
        style={{
          background: isDark
            ? 'linear-gradient(to right, transparent, rgba(140,165,143,0.25), transparent)'
            : 'linear-gradient(to right, transparent, rgba(140,165,143,0.3), transparent)',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: false }}
      />
    </div>
  );
}
