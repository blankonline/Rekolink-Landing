import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Smile, Zap, SlidersHorizontal } from 'lucide-react';

export function ValueBeSeen() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9]);

  const text = "Real recognition. From real people. Your work finally speaks for itself.";
  const words = text.split(' ');

  const cards = [
    {
      icon: Smile,
      title: 'Authentic',
      description: 'Every piece of recognition comes from someone who worked alongside you, not from automated systems or self-promotion. This is feedback you can trust because it\u2019s grounded in shared experience.',
      delay: 1.0,
    },
    {
      icon: Zap,
      title: 'Impactful',
      description: 'Data-driven feedback that goes beyond likes and numbers to reveal the specific skills and qualities that make you valuable \u2014 the insights that truly matter for your career trajectory.',
      delay: 1.15,
    },
    {
      icon: SlidersHorizontal,
      title: 'Meaningful',
      description: 'Recognition that moves beyond superficial praise to deliver actionable insights that help you grow as a professional and open doors to new opportunities.',
      delay: 1.3,
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden px-4 sm:px-8"
      style={{ background: '#FAFAFA' }}
    >
      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-grid-light pointer-events-none" />

      <motion.div
        ref={ref}
        className="relative max-w-[1440px] mx-auto text-center z-10 py-20"
        style={{ opacity, scale }}
      >
        {/* Headline */}
        <div className="overflow-hidden mb-12">
          <motion.h2
            style={{
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 700,
              lineHeight: '110%',
              letterSpacing: '-0.04em',
              color: '#0A0A0A',
            }}
            initial={{ y: 80, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 80, opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Be Seen for What You{' '}
            <span style={{ color: '#47634A' }}>Do Best.</span>
          </motion.h2>
        </div>

        {/* Subtitle with word fade */}
        <div className="max-w-[720px] mx-auto">
          <p style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', lineHeight: '155%' }}>
            {words.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block mr-2"
                style={{ color: '#555' }}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.04, ease: "easeOut" }}
              >
                {word}
              </motion.span>
            ))}
          </p>
        </div>

        {/* Divider line */}
        <motion.div
          className="w-24 h-px mx-auto mt-14"
          style={{ background: 'linear-gradient(to right, transparent, #8CA58F, transparent)' }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
        />

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-[1100px] mx-auto">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="group relative rounded-2xl p-8 text-left transition-all duration-300"
              style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.7, delay: card.delay, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -6,
                boxShadow: '0 20px 50px rgba(0,0,0,0.06)',
                borderColor: 'rgba(140, 165, 143, 0.3)',
              }}
            >
              {/* Icon */}
              <motion.div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: 'linear-gradient(135deg, #47634A, #8CA58F)',
                }}
                whileHover={{ scale: 1.05 }}
              >
                <card.icon className="w-6 h-6" style={{ color: '#fff' }} />
              </motion.div>

              <h3
                className="mb-3 transition-colors duration-300 group-hover:text-[#47634A]"
                style={{ fontSize: '20px', fontWeight: 600, color: '#0A0A0A' }}
              >
                {card.title}
              </h3>

              <p style={{ fontSize: '15px', lineHeight: '160%', color: '#666' }}>
                {card.description}
              </p>

              {/* Subtle bottom accent on hover */}
              <div
                className="absolute bottom-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to right, transparent, #8CA58F, transparent)' }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
