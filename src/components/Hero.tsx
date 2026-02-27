import { motion, useScroll, useTransform } from 'motion/react';
import { Shield, Award, TrendingUp } from 'lucide-react';
import { TrustIndexMockup } from './TrustIndexMockup';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useRef } from 'react';
import logo from '../assets/top_bar_logo.png';

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const trustIndicators = [
    {
      icon: Shield,
      text: "Verified by managers, colleagues & clients"
    },
    {
      icon: Award,
      text: "Evidence-based profile \u2014 not just job titles"
    },
    {
      icon: TrendingUp,
      text: "A modern alternative to traditional platforms"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden min-h-[90vh] flex flex-col pt-20 sm:pt-24 lg:pt-28 pb-4"
      style={{ background: '#0A0A0A' }}
    >
      {/* Background effects */}
      <div className="absolute inset-0 dot-grid pointer-events-none" />
      <div
        className="absolute top-[-30%] right-[-10%] w-[70%] h-[80%] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(140, 165, 143, 0.08) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[60%] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(71, 99, 74, 0.06) 0%, transparent 70%)',
        }}
      />

      {/* Logo */}
      <motion.div
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20 w-full mb-14 lg:mb-20 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        <motion.a
          href="/"
          className="inline-flex items-center group"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            initial={{ filter: 'blur(8px)', opacity: 0 }}
            animate={{ filter: 'blur(0px)', opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ImageWithFallback
              src={logo}
              alt="Rekolink - Match. Grow. Succeed"
              className="h-10 w-auto transition-all duration-300 brightness-0 invert opacity-90 group-hover:opacity-100"
            />
          </motion.div>
        </motion.a>
      </motion.div>

      <motion.div
        className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20 py-12 lg:py-16 w-full flex-1 flex items-center z-10"
        style={{ opacity, scale }}
      >
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left Column - Text */}
          <motion.div
            className="max-w-[560px] mx-auto lg:mx-0"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] font-medium tracking-wide"
                style={{
                  background: 'rgba(140, 165, 143, 0.1)',
                  border: '1px solid rgba(140, 165, 143, 0.2)',
                  color: '#8CA58F',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#8CA58F', boxShadow: '0 0 6px rgba(140, 165, 143, 0.6)' }}
                />
                Professional Recognition Platform
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="mt-8 max-w-[520px]"
              variants={itemVariants}
              style={{
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: '105%',
                letterSpacing: '-0.04em',
                color: '#FAFAFA',
              }}
            >
              No Noise. No Self-Promotion.{' '}
              <span className="text-glow-green" style={{ color: '#8CA58F' }}>
                Just Real Trust.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="mt-6 max-w-[560px]"
              variants={itemVariants}
              style={{
                fontSize: 'clamp(18px, 2vw, 24px)',
                lineHeight: '155%',
                color: 'rgba(250, 250, 250, 0.55)',
              }}
            >
              Let your skills speak — and grow with recognition that truly matters.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              variants={itemVariants}
            >
              {/* App Store Button - Glassmorphism */}
              <motion.button
                className="flex items-center gap-3 px-6 py-4 rounded-xl transition-all relative overflow-hidden group"
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  background: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#FAFAFA',
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 0 30px rgba(140, 165, 143, 0.15)',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs" style={{ opacity: 0.5 }}>Download on the</div>
                  <div>App Store</div>
                </div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  style={{ opacity: 0 }}
                  whileHover={{ opacity: 1, x: ['-100%', '100%'] }}
                  transition={{ duration: 0.6 }}
                />
              </motion.button>

              {/* Google Play Button */}
              <motion.button
                className="flex items-center gap-3 px-6 py-4 rounded-xl transition-all relative overflow-hidden group"
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  background: 'rgba(140, 165, 143, 0.15)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(140, 165, 143, 0.3)',
                  color: '#FAFAFA',
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 0 40px rgba(140, 165, 143, 0.2)',
                  borderColor: 'rgba(140, 165, 143, 0.5)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs" style={{ opacity: 0.5 }}>Get it on</div>
                  <div>Google Play</div>
                </div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  style={{ opacity: 0 }}
                  whileHover={{ opacity: 1, x: ['-100%', '100%'] }}
                  transition={{ duration: 0.6 }}
                />
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div className="mt-12 flex flex-col gap-4" variants={containerVariants}>
              {trustIndicators.map((indicator, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3 group cursor-default"
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                >
                  <div className="relative mt-0.5">
                    <indicator.icon
                      className="w-4 h-4 flex-shrink-0"
                      strokeWidth={2}
                      style={{ color: '#8CA58F' }}
                    />
                  </div>
                  <span
                    className="transition-colors duration-300"
                    style={{ fontSize: '14px', color: 'rgba(250, 250, 250, 0.4)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(250, 250, 250, 0.7)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(250, 250, 250, 0.4)')}
                  >
                    {indicator.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Phone Mockup */}
          <motion.div
            className="relative flex items-center justify-center lg:justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <TrustIndexMockup />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, #0A0A0A)',
        }}
      />
    </section>
  );
}
