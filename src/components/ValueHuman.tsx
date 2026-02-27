import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Users, ShieldCheck, Volume2 } from 'lucide-react';

export function ValueHuman() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const features = [
    {
      icon: Users,
      title: 'Human-Centered',
      desc: 'Built on genuine connections between real professionals',
      delay: 0.7,
    },
    {
      icon: ShieldCheck,
      title: 'Verified & Secure',
      desc: 'Every recognition is authenticated and meaningful',
      delay: 0.9,
    },
    {
      icon: Volume2,
      title: 'No Noise',
      desc: 'Free from spam, self-promotion, and empty validation',
      delay: 1.1,
    },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-[800px] flex items-center justify-center overflow-hidden px-4 sm:px-8 py-24"
      style={{ background: '#0A0A0A' }}
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      {/* Subtle radial glow */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(140,165,143,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1440px] mx-auto w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left side - Trust Index visualization */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative w-full max-w-[500px] h-[500px]">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <defs>
                  <linearGradient id="circleGradientDark1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8CA58F" />
                    <stop offset="100%" stopColor="#B7E1D2" />
                  </linearGradient>
                  <linearGradient id="circleGradientDark2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6A9C8A" />
                    <stop offset="100%" stopColor="#8CA58F" />
                  </linearGradient>
                  <linearGradient id="circleGradientDark3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4A7C65" />
                    <stop offset="100%" stopColor="#6A9C8A" />
                  </linearGradient>
                  <filter id="circleGlowDark">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Background guide circles */}
                <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="40" />
                <circle cx="200" cy="200" r="105" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="30" />
                <circle cx="200" cy="200" r="70" fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="20" />

                {/* Animated Circle 1 - Outermost */}
                <motion.circle
                  cx="200"
                  cy="200"
                  r="140"
                  fill="none"
                  stroke="url(#circleGradientDark1)"
                  strokeWidth="40"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 140}
                  initial={{ strokeDashoffset: 2 * Math.PI * 140, opacity: 0 }}
                  animate={isInView ? { strokeDashoffset: 2 * Math.PI * 140 * 0.13, opacity: 1 } : { strokeDashoffset: 2 * Math.PI * 140, opacity: 0 }}
                  transition={{ duration: 2.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  filter="url(#circleGlowDark)"
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '200px 200px' }}
                />

                {/* Animated Circle 2 - Middle */}
                <motion.circle
                  cx="200"
                  cy="200"
                  r="105"
                  fill="none"
                  stroke="url(#circleGradientDark2)"
                  strokeWidth="30"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 105}
                  initial={{ strokeDashoffset: 2 * Math.PI * 105, opacity: 0 }}
                  animate={isInView ? { strokeDashoffset: 2 * Math.PI * 105 * 0.13, opacity: 1 } : { strokeDashoffset: 2 * Math.PI * 105, opacity: 0 }}
                  transition={{ duration: 2.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  filter="url(#circleGlowDark)"
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '200px 200px' }}
                />

                {/* Animated Circle 3 - Innermost */}
                <motion.circle
                  cx="200"
                  cy="200"
                  r="70"
                  fill="none"
                  stroke="url(#circleGradientDark3)"
                  strokeWidth="20"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 70}
                  initial={{ strokeDashoffset: 2 * Math.PI * 70, opacity: 0 }}
                  animate={isInView ? { strokeDashoffset: 2 * Math.PI * 70 * 0.13, opacity: 1 } : { strokeDashoffset: 2 * Math.PI * 70, opacity: 0 }}
                  transition={{ duration: 2.5, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  filter="url(#circleGlowDark)"
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '200px 200px' }}
                />

                {/* Dots around outer circle */}
                {[...Array(12)].map((_, i) => {
                  const angle = (i * 30 - 90) * (Math.PI / 180);
                  const x = 200 + Math.cos(angle) * 140;
                  const y = 200 + Math.sin(angle) * 140;

                  return (
                    <motion.circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="2.5"
                      fill="#8CA58F"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 0.5, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ duration: 0.4, delay: 1.8 + i * 0.05, type: "spring", stiffness: 300 }}
                    />
                  );
                })}

                {/* Center point */}
                <motion.circle
                  cx="200"
                  cy="200"
                  r="6"
                  fill="#8CA58F"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: [0, 1.2, 1] } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.6, delay: 2.5, type: "spring", stiffness: 200 }}
                />
                <motion.circle
                  cx="200"
                  cy="200"
                  r="6"
                  fill="none"
                  stroke="rgba(140,165,143,0.4)"
                  strokeWidth="1"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: [0, 0.5, 0], scale: [0.5, 2, 2.5] } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 1.5, delay: 2.5, repeat: Infinity, repeatDelay: 2 }}
                />
              </svg>

              {/* Center stat */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
                <motion.div
                  style={{ fontSize: '64px', fontWeight: 700, lineHeight: 1, color: '#FAFAFA' }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.8, delay: 2.8, type: "spring", stiffness: 150 }}
                >
                  87%
                </motion.div>
                <motion.div
                  className="px-4 py-1.5 rounded-full"
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#8CA58F',
                    background: 'rgba(140,165,143,0.1)',
                    border: '1px solid rgba(140,165,143,0.2)',
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.5, delay: 3 }}
                >
                  Trust Score
                </motion.div>
              </div>

              {/* Floating particles */}
              {[...Array(8)].map((_, i) => {
                const angle = (i * 45) * (Math.PI / 180);
                const distance = 180;
                const x = 50 + (Math.cos(angle) * distance) / 500 * 100;
                const y = 50 + (Math.sin(angle) * distance) / 400 * 100;

                return (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full"
                    style={{ left: `${x}%`, top: `${y}%`, background: '#8CA58F' }}
                    animate={{ y: [0, -12, 0], opacity: [0.2, 0.6, 0.2], scale: [1, 1.3, 1] }}
                    transition={{ duration: 3 + i * 0.4, delay: 3 + i * 0.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                );
              })}

              {/* Ambient glow */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
                style={{ background: 'rgba(140,165,143,0.06)', filter: 'blur(60px)' }}
                animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 4, delay: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>

          {/* Right side - Text */}
          <motion.div
            className="flex flex-col gap-8 text-left"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <motion.h2
                className="mb-4"
                style={{
                  fontSize: 'clamp(36px, 5vw, 60px)',
                  fontWeight: 700,
                  lineHeight: '110%',
                  letterSpacing: '-0.04em',
                  color: '#FAFAFA',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Recognition That Feels{' '}
                <span className="text-glow-green" style={{ color: '#8CA58F' }}>Real.</span>
              </motion.h2>

              <motion.p
                style={{ fontSize: 'clamp(16px, 2vw, 18px)', lineHeight: '160%', color: 'rgba(250,250,250,0.45)' }}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Because careers are built on people \u2014 not noise, not algorithms.
              </motion.p>
            </div>

            {/* Feature list */}
            <div className="flex flex-col gap-4">
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-4 group p-4 rounded-xl transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                  initial={{ opacity: 0, x: 24 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
                  transition={{ duration: 0.6, delay: feature.delay }}
                  whileHover={{
                    background: 'rgba(255,255,255,0.05)',
                    borderColor: 'rgba(140,165,143,0.2)',
                  }}
                >
                  <motion.div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      background: 'rgba(140,165,143,0.1)',
                      border: '1px solid rgba(140,165,143,0.15)',
                    }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <feature.icon className="w-5 h-5" style={{ color: '#8CA58F' }} />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="mb-1" style={{ fontSize: '16px', fontWeight: 600, color: '#FAFAFA' }}>
                      {feature.title}
                    </h3>
                    <p style={{ fontSize: '14px', lineHeight: '155%', color: 'rgba(250,250,250,0.4)' }}>
                      {feature.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Decorative line */}
            <motion.div
              className="w-20 h-px"
              style={{ background: 'linear-gradient(to right, rgba(140,165,143,0.4), transparent)' }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 1, delay: 1.3, ease: "easeOut" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
