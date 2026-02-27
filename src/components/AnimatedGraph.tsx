import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

function CountUpNumber({ value, suffix = '', isInView, delay }: { value: number; suffix?: string; isInView: boolean; delay: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      let start = 0;
      const duration = 1500;
      const increment = value / (duration / 16);

      const counter = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(counter);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(counter);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [isInView, value, delay]);

  return <span>{count}{suffix}</span>;
}

export function AnimatedGraph() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skills = [
    { name: 'Leadership', value: 85, color: '#47634A' },
    { name: 'Communication', value: 92, color: '#8CA58F' },
    { name: 'Technical Skills', value: 78, color: '#5E8D75' },
    { name: 'Collaboration', value: 88, color: '#326C56' },
  ];

  const metrics = [
    { label: 'Skills Verified', value: 24, icon: '\u2713' },
    { label: 'Endorsements', value: 156, icon: '\u2605' },
    { label: 'Trust Score', value: 94, suffix: '%', icon: '\u25C8' },
  ];

  const narrativeCards = [
    { title: 'Skills That Matter', desc: 'Recognized for what you actually do, not just what you claim' },
    { title: 'Impact Tracking', desc: 'See the real difference your work makes' },
    { title: 'Continuous Evolution', desc: 'Your profile grows as you develop and achieve' },
    { title: 'Perfect Connections', desc: 'Match with opportunities that align with your strengths' },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-[800px] flex items-center justify-center overflow-hidden px-4 sm:px-8 py-24"
      style={{ background: '#FAFAFA' }}
    >
      <div className="absolute inset-0 dot-grid-light pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left side - Text */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span
                className="uppercase tracking-widest"
                style={{ fontSize: '13px', fontWeight: 600, color: '#47634A', letterSpacing: '0.1em' }}
              >
                Real Impact
              </span>
            </motion.div>

            <motion.h2
              style={{
                fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 700,
                lineHeight: '110%',
                letterSpacing: '-0.03em',
                color: '#0A0A0A',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Measurable <span style={{ color: '#47634A' }}>Growth,</span> Visible Results
            </motion.h2>

            <motion.p
              style={{ fontSize: 'clamp(16px, 2vw, 18px)', lineHeight: '160%', color: '#666' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Track your professional development through data-driven insights.
              Every recommendation, skill verification, and connection builds your credibility.
            </motion.p>

            {/* Narrative cards - 2x2 */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {narrativeCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  className="group rounded-xl p-5 transition-all duration-300"
                  style={{
                    background: '#fff',
                    border: '1px solid rgba(0,0,0,0.06)',
                  }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.6, delay: 0.7 + i * 0.1 }}
                  whileHover={{
                    y: -3,
                    boxShadow: '0 8px 24px rgba(0,0,0,0.05)',
                    borderColor: 'rgba(140,165,143,0.3)',
                  }}
                >
                  {/* Left accent bar */}
                  <div className="flex gap-4">
                    <div
                      className="w-0.5 rounded-full flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: '#8CA58F' }}
                    />
                    <div className="flex flex-col gap-1.5">
                      <h3
                        className="group-hover:text-[#47634A] transition-colors duration-300"
                        style={{ fontSize: '15px', fontWeight: 600, color: '#0A0A0A' }}
                      >
                        {card.title}
                      </h3>
                      <p style={{ fontSize: '13px', lineHeight: '155%', color: '#888' }}>
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Skills Dashboard */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative w-full max-w-[480px] rounded-2xl p-8 overflow-hidden"
              style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.06)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.05)',
              }}
            >
              {/* Metrics row */}
              <div className="flex justify-between mb-8">
                {metrics.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
                  >
                    <motion.div
                      className="w-10 h-10 mx-auto mb-2 rounded-full flex items-center justify-center"
                      style={{ background: '#F5F5F5' }}
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ duration: 0.4, delay: 0.9 + i * 0.15, type: "spring" }}
                    >
                      <span style={{ color: '#47634A', fontSize: '14px' }}>{metric.icon}</span>
                    </motion.div>
                    <div style={{ color: '#0A0A0A', fontWeight: 700, fontSize: '24px' }}>
                      <CountUpNumber value={metric.value} suffix={metric.suffix} isInView={isInView} delay={1.0 + i * 0.15} />
                    </div>
                    <div style={{ color: '#999', fontSize: '12px', marginTop: '2px' }}>{metric.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px mb-6" style={{ background: 'rgba(0,0,0,0.05)' }} />

              {/* Skills Progress Bars */}
              <div className="flex flex-col gap-5">
                <motion.div
                  style={{ color: '#0A0A0A', fontWeight: 600, fontSize: '14px', letterSpacing: '-0.01em' }}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                >
                  Verified Skills
                </motion.div>

                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    className="flex flex-col gap-2"
                    initial={{ opacity: 0, x: -16 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                    transition={{ duration: 0.5, delay: 1.4 + i * 0.12 }}
                  >
                    <div className="flex justify-between items-center">
                      <span style={{ color: '#555', fontSize: '14px' }}>{skill.name}</span>
                      <span style={{ color: '#47634A', fontWeight: 600, fontSize: '14px' }}>{skill.value}%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.04)' }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: skill.color,
                          boxShadow: `0 0 8px ${skill.color}40`,
                        }}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.value}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 1.5 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Growth indicator */}
              <motion.div
                className="mt-8 p-4 rounded-xl flex items-center justify-between"
                style={{ background: '#F8F8F8', border: '1px solid rgba(0,0,0,0.04)' }}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.5, delay: 2.0 }}
              >
                <div>
                  <div style={{ color: '#999', fontSize: '12px' }}>Overall Growth</div>
                  <div style={{ color: '#0A0A0A', fontWeight: 600, fontSize: '16px' }}>This Quarter</div>
                </div>
                <motion.div
                  className="px-4 py-2 rounded-lg"
                  style={{ background: '#47634A', color: '#fff' }}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.4, delay: 2.2, type: "spring" }}
                >
                  <div style={{ fontSize: '18px', fontWeight: 700 }}>+27%</div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
