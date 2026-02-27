import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Newspaper, Video, ArrowUpRight } from 'lucide-react';
import spotlight1 from '../assets/spotlight_1.png';
import spotlight2 from '../assets/spotlight_2.png';
import spotlight3 from '../assets/spotlight_3.png';

export function SocialProof() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const cards = [
    {
      icon: Newspaper,
      title: 'The Future of Professional Recognition',
      description: 'Rekolink is revolutionizing how professionals build trust and credibility in the digital age.',
      source: spotlight1,
      sourceAlt: 'BFM TV',
      delay: 0.4,
      accentColor: '#47634A',
    },
    {
      icon: Video,
      title: 'Building Trust in the Modern Workplace',
      description: 'A refreshing approach to professional networking that prioritizes authenticity over self-promotion.',
      source: spotlight2,
      sourceAlt: 'Regards de dirigeants',
      delay: 0.55,
      accentColor: '#8CA58F',
    },
    {
      icon: Newspaper,
      title: 'Recognition That Actually Matters',
      description: 'Finally, a platform that understands recognition should come from those who know your work best.',
      source: spotlight3,
      sourceAlt: 'Le Figaro',
      delay: 0.7,
      accentColor: '#DC8285',
    },
  ];

  return (
    <section
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden px-4 sm:px-8 py-24"
      style={{ background: '#FAFAFA' }}
    >
      <div className="absolute inset-0 dot-grid-light pointer-events-none" />

      <motion.div
        ref={ref}
        className="relative max-w-[1440px] mx-auto text-center z-10"
      >
        {/* Headline */}
        <motion.h2
          style={{
            fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 700,
            lineHeight: '110%',
            letterSpacing: '-0.04em',
            color: '#0A0A0A',
          }}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Rekolink in the <span style={{ color: '#47634A' }}>Spotlight.</span>
        </motion.h2>

        <motion.p
          className="mt-4 mb-16"
          style={{ fontSize: 'clamp(16px, 2vw, 18px)', lineHeight: '155%', color: '#888' }}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          Rekolink is making headlines.
        </motion.p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-[1100px] mx-auto">
          {cards.map((card) => (
            <motion.div
              key={card.title}
              className="group relative rounded-2xl p-8 text-left transition-all duration-300 overflow-hidden"
              style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: card.delay, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -6,
                boxShadow: '0 20px 50px rgba(0,0,0,0.06)',
                borderColor: 'rgba(140,165,143,0.3)',
              }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(to right, transparent, ${card.accentColor}, transparent)` }}
              />

              {/* Type badge */}
              <motion.div
                className="absolute top-6 right-6 rounded-full p-2"
                style={{ background: '#F5F5F5' }}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.5, delay: card.delay + 0.2, type: "spring" }}
              >
                <card.icon className="w-4 h-4" style={{ color: '#47634A' }} />
              </motion.div>

              {/* Quote mark */}
              <motion.div
                className="mb-6"
                style={{ color: '#8CA58F' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.5, delay: card.delay + 0.15, type: "spring" }}
              >
                <svg width="32" height="24" viewBox="0 0 40 32" fill="currentColor" opacity="0.4">
                  <path d="M0 32V16C0 7.168 5.824 0 16 0v6.4C10.752 6.4 6.4 10.176 6.4 16v2.4H16V32H0zm24 0V16c0-8.832 5.824-16 16-16v6.4c-5.248 0-9.6 3.776-9.6 9.6v2.4h9.6V32H24z" />
                </svg>
              </motion.div>

              <h3 className="mb-3" style={{ fontSize: '18px', fontWeight: 600, lineHeight: '135%', color: '#0A0A0A' }}>
                {card.title}
              </h3>

              <p className="mb-8" style={{ fontSize: '14px', lineHeight: '165%', color: '#888' }}>
                {card.description}
              </p>

              {/* Source + CTA */}
              <div className="flex items-center justify-between mt-auto">
                <ImageWithFallback
                  src={card.source}
                  alt={card.sourceAlt}
                  className="h-4 w-auto object-contain opacity-50"
                />

                <motion.button
                  className="group/btn flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-all duration-200"
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#47634A',
                    border: '1px solid rgba(71,99,74,0.2)',
                  }}
                  whileHover={{
                    scale: 1.03,
                    backgroundColor: '#47634A',
                    color: '#fff',
                    borderColor: '#47634A',
                  }}
                >
                  View more
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
