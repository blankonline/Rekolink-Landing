import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function ValuePotential() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const skills = [
    { name: 'Leadership', angle: 0 },
    { name: 'Technical', angle: 60 },
    { name: 'Communication', angle: 120 },
    { name: 'Creativity', angle: 180 },
    { name: 'Collaboration', angle: 240 },
    { name: 'Problem Solving', angle: 300 },
  ];

  const user1Values = [85, 70, 90, 65, 80, 75];
  const user2Values = [60, 90, 70, 85, 65, 80];

  const getPolygonPoints = (values: number[], centerX: number, centerY: number, maxRadius: number) => {
    return values
      .map((value, i) => {
        const angle = (i * 60 - 90) * (Math.PI / 180);
        const radius = (value / 100) * maxRadius;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        return `${x},${y}`;
      })
      .join(' ');
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden px-4 sm:px-8 py-24"
      style={{ background: '#0A0A0A' }}
    >
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      <motion.div
        ref={ref}
        className="relative max-w-[1440px] mx-auto z-10 w-full"
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
          scale: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9]),
        }}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Text */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block mb-8">
              <motion.h2
                className="relative z-10"
                style={{
                  fontSize: 'clamp(40px, 6vw, 64px)',
                  fontWeight: 700,
                  lineHeight: '110%',
                  letterSpacing: '-0.04em',
                  color: '#FAFAFA',
                }}
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                Where Potential Finds Its{' '}
                <span className="text-glow-green" style={{ color: '#8CA58F' }}>
                  Match.
                </span>
              </motion.h2>
            </div>

            <motion.div
              className="max-w-[600px] mx-auto lg:mx-0 flex flex-col gap-4 mb-8"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            >
              <motion.p
                style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', lineHeight: '155%', color: 'rgba(250,250,250,0.55)' }}
                initial={{ opacity: 0, x: -24 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                Rekolink reveals what truly makes you valuable:
              </motion.p>
              <motion.p
                style={{
                  fontSize: 'clamp(18px, 2.5vw, 24px)',
                  lineHeight: '155%',
                  fontWeight: 500,
                  color: '#8CA58F',
                  textShadow: '0 0 30px rgba(140,165,143,0.2)',
                }}
                initial={{ opacity: 0, x: 24 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                your skills, your impact, your evolution.
              </motion.p>
            </motion.div>

            {/* Legend */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <div
                className="flex items-center gap-3 rounded-lg px-4 py-2.5"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div className="w-3 h-3 rounded-full" style={{ background: '#8CA58F', boxShadow: '0 0 8px rgba(140,165,143,0.4)' }} />
                <span style={{ fontSize: '14px', color: 'rgba(250,250,250,0.6)' }}>Your Profile</span>
              </div>
              <div
                className="flex items-center gap-3 rounded-lg px-4 py-2.5"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div className="w-3 h-3 rounded-full" style={{ background: '#DC8285', boxShadow: '0 0 8px rgba(220,130,133,0.4)' }} />
                <span style={{ fontSize: '14px', color: 'rgba(250,250,250,0.6)' }}>Matched Opportunity</span>
              </div>
            </motion.div>

            <motion.p
              className="mt-6 max-w-[500px] mx-auto lg:mx-0"
              style={{ fontSize: '15px', lineHeight: '165%', color: 'rgba(250,250,250,0.35)' }}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              Compare skill profiles to find the perfect alignment between your strengths and opportunity requirements.
            </motion.p>
          </div>

          {/* Right side - Radar Graph */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative w-full max-w-[500px] h-[500px]">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <defs>
                  <linearGradient id="user1GradientDark" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8CA58F" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#47634A" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id="user2GradientDark" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#DC8285" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#B75A5D" stopOpacity="0.1" />
                  </linearGradient>
                  <filter id="radarGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Grid circles */}
                {[40, 80, 120, 160].map((radius, i) => (
                  <motion.circle
                    key={`grid-circle-${i}`}
                    cx="200"
                    cy="200"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                    initial={{ r: 0, opacity: 0 }}
                    animate={isInView ? { r: radius, opacity: 1 } : { r: 0, opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
                  />
                ))}

                {/* Axis lines */}
                {skills.map((skill, i) => {
                  const angle = (skill.angle - 90) * (Math.PI / 180);
                  const x2 = 200 + Math.cos(angle) * 160;
                  const y2 = 200 + Math.sin(angle) * 160;

                  return (
                    <motion.line
                      key={`axis-${i}`}
                      x1="200"
                      y1="200"
                      x2="200"
                      y2="200"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                      initial={{ x2: 200, y2: 200, opacity: 0 }}
                      animate={isInView ? { x2, y2, opacity: 1 } : { x2: 200, y2: 200, opacity: 0 }}
                      transition={{ duration: 0.5, delay: 1.2 + i * 0.08 }}
                    />
                  );
                })}

                {/* Skill labels */}
                {skills.map((skill, i) => {
                  const angle = (skill.angle - 90) * (Math.PI / 180);
                  const x = 200 + Math.cos(angle) * 185;
                  const y = 200 + Math.sin(angle) * 185;

                  return (
                    <motion.text
                      key={`label-${i}`}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="rgba(250,250,250,0.4)"
                      fontSize="11"
                      fontWeight="500"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.5, delay: 1.5 + i * 0.08 }}
                    >
                      {skill.name}
                    </motion.text>
                  );
                })}

                {/* User 2 polygon (pink) */}
                <motion.polygon
                  points={getPolygonPoints(user2Values, 200, 200, 160)}
                  fill="url(#user2GradientDark)"
                  stroke="#DC8285"
                  strokeWidth="1.5"
                  strokeOpacity="0.6"
                  filter="url(#radarGlow)"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '200px 200px' }}
                />

                {/* User 1 polygon (green) */}
                <motion.polygon
                  points={getPolygonPoints(user1Values, 200, 200, 160)}
                  fill="url(#user1GradientDark)"
                  stroke="#8CA58F"
                  strokeWidth="1.5"
                  strokeOpacity="0.8"
                  filter="url(#radarGlow)"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.8, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '200px 200px' }}
                />

                {/* Data points user1 */}
                {user1Values.map((value, i) => {
                  const angle = (i * 60 - 90) * (Math.PI / 180);
                  const radius = (value / 100) * 160;
                  const cx = 200 + Math.cos(angle) * radius;
                  const cy = 200 + Math.sin(angle) * radius;

                  return (
                    <motion.circle
                      key={`user1-point-${i}`}
                      cx={cx}
                      cy={cy}
                      r="4"
                      fill="#0A0A0A"
                      stroke="#8CA58F"
                      strokeWidth="2"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      transition={{ duration: 0.4, delay: 2.0 + i * 0.1, type: "spring", stiffness: 300 }}
                      style={{ transformOrigin: `${cx}px ${cy}px` }}
                    />
                  );
                })}

                {/* Data points user2 */}
                {user2Values.map((value, i) => {
                  const angle = (i * 60 - 90) * (Math.PI / 180);
                  const radius = (value / 100) * 160;
                  const cx = 200 + Math.cos(angle) * radius;
                  const cy = 200 + Math.sin(angle) * radius;

                  return (
                    <motion.circle
                      key={`user2-point-${i}`}
                      cx={cx}
                      cy={cy}
                      r="4"
                      fill="#0A0A0A"
                      stroke="#DC8285"
                      strokeWidth="2"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      transition={{ duration: 0.4, delay: 2.2 + i * 0.1, type: "spring", stiffness: 300 }}
                      style={{ transformOrigin: `${cx}px ${cy}px` }}
                    />
                  );
                })}

                {/* Center point */}
                <motion.circle
                  cx="200"
                  cy="200"
                  r="5"
                  fill="#8CA58F"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.4, delay: 1.5, type: "spring", stiffness: 300 }}
                />

                {/* Pulsing center ring */}
                <motion.circle
                  cx="200"
                  cy="200"
                  r="5"
                  fill="none"
                  stroke="#8CA58F"
                  strokeWidth="1"
                  initial={{ r: 5, opacity: 0 }}
                  animate={isInView ? { r: [5, 20, 5], opacity: [0.6, 0, 0.6] } : { r: 5, opacity: 0 }}
                  transition={{ duration: 2, delay: 2.5, repeat: Infinity, ease: "easeOut" }}
                />
              </svg>

              {/* Ambient glow */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full pointer-events-none"
                style={{ background: 'rgba(140,165,143,0.06)', filter: 'blur(50px)' }}
                animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 4, delay: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
