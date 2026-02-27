import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="relative flex items-center justify-center overflow-hidden px-4 sm:px-8 py-24 sm:py-32"
      style={{ background: '#0A0A0A' }}
    >
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      {/* Dramatic radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(140,165,143,0.1) 0%, rgba(220,130,133,0.04) 40%, transparent 70%)',
        }}
      />

      {/* Animated glow pulse */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'rgba(140,165,143,0.05)', filter: 'blur(80px)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-[900px] mx-auto w-full z-10 text-center">
        {/* Headline */}
        <motion.h2
          className="mb-6"
          style={{
            fontSize: 'clamp(44px, 7vw, 80px)',
            fontWeight: 700,
            lineHeight: '108%',
            letterSpacing: '-0.04em',
            color: '#FAFAFA',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Ready to Be{' '}
          <span className="text-glow-green" style={{ color: '#8CA58F' }}>
            Recognized?
          </span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          className="mb-14"
          style={{
            fontSize: 'clamp(18px, 2.5vw, 24px)',
            lineHeight: '155%',
            color: 'rgba(250,250,250,0.5)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Start your growth journey today.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          {/* App Store Button - Glassmorphism */}
          <motion.button
            className="group relative flex items-center gap-3 px-8 py-5 rounded-2xl overflow-hidden"
            style={{
              fontSize: '18px',
              fontWeight: 500,
              color: '#FAFAFA',
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
            whileHover={{
              scale: 1.03,
              y: -3,
              boxShadow: '0 0 40px rgba(140,165,143,0.15)',
              borderColor: 'rgba(255,255,255,0.2)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-7 h-7 relative z-10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            <div className="text-left relative z-10">
              <div className="text-xs" style={{ opacity: 0.5 }}>Download on the</div>
              <div className="text-lg">App Store</div>
            </div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              style={{ opacity: 0 }}
              whileHover={{ opacity: 1, x: ['-100%', '100%'] }}
              transition={{ duration: 0.7 }}
            />
          </motion.button>

          {/* Google Play Button */}
          <motion.button
            className="group relative flex items-center gap-3 px-8 py-5 rounded-2xl overflow-hidden"
            style={{
              fontSize: '18px',
              fontWeight: 500,
              color: '#FAFAFA',
              background: 'rgba(140,165,143,0.15)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(140,165,143,0.3)',
            }}
            whileHover={{
              scale: 1.03,
              y: -3,
              boxShadow: '0 0 50px rgba(140,165,143,0.2)',
              borderColor: 'rgba(140,165,143,0.5)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-7 h-7 relative z-10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            <div className="text-left relative z-10">
              <div className="text-xs" style={{ opacity: 0.5 }}>Get it on</div>
              <div className="text-lg">Google Play</div>
            </div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              style={{ opacity: 0 }}
              whileHover={{ opacity: 1, x: ['-100%', '100%'] }}
              transition={{ duration: 0.7 }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
