import { motion, useMotionValue, useTransform, useSpring, useScroll } from 'motion/react';
import { useState, useRef } from 'react';
import profileImage from '../assets/iphone_mock_image.png';

export function TrustIndexMockup() {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scrollY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const smoothScrollY = useSpring(scrollY, { stiffness: 50, damping: 20 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [4, -4]);
  const rotateY = useTransform(mouseX, [-300, 300], [-4, 4]);

  const springConfig = { stiffness: 300, damping: 30 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000, y: smoothScrollY }}
    >
      {/* Ambient glow behind phone */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(140, 165, 143, 0.12) 0%, transparent 60%)',
          transform: 'scale(1.8)',
          filter: 'blur(40px)',
        }}
      />

      {/* Floating animation wrapper with tilt */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Phone Frame */}
        <motion.div
          className="relative rounded-[2.8rem] p-[3px]"
          style={{
            width: '302px',
            height: '656px',
            background: 'linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.08) 100%)',
            boxShadow: isHovered
              ? '0 50px 100px rgba(0,0,0,0.6), 0 0 60px rgba(140,165,143,0.1), inset 0 0 0 1px rgba(255,255,255,0.08)'
              : '0 40px 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.06)',
            transformStyle: "preserve-3d",
            transition: 'box-shadow 0.4s ease',
          }}
        >
          {/* Inner bezel */}
          <div
            className="relative w-full h-full rounded-[2.6rem] overflow-hidden"
            style={{ background: '#000' }}
          >
            {/* Status Bar Background */}
            <div className="absolute top-0 left-0 right-0 h-10 bg-white z-20" />

            {/* Dynamic Island */}
            <div
              className="absolute top-[13px] left-1/2 -translate-x-1/2 w-[95px] h-[28px] bg-black rounded-full z-30"
              style={{ boxShadow: '0 2px 10px rgba(0, 0, 0, 0.5)' }}
            />

            {/* Profile Screenshot */}
            <div className="w-full h-full flex items-center justify-center">
              <img
                src={profileImage}
                alt="Laurent Colon - Rekolink Profile"
                className="w-full h-full object-contain"
                draggable={false}
              />
            </div>
          </div>

          {/* Side buttons */}
          <div className="absolute left-0 top-[90px] w-[2px] h-9 rounded-r-sm"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          />
          <div className="absolute left-0 top-[135px] w-[2px] h-12 rounded-r-sm"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          />
          <div className="absolute left-0 top-[188px] w-[2px] h-12 rounded-r-sm"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          />
          <div className="absolute right-0 top-[150px] w-[2px] h-16 rounded-l-sm"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          />
        </motion.div>
      </motion.div>

      {/* Decorative glow orbs */}
      <motion.div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full pointer-events-none"
        style={{ background: 'rgba(140, 165, 143, 0.15)', filter: 'blur(30px)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full pointer-events-none"
        style={{ background: 'rgba(71, 99, 74, 0.12)', filter: 'blur(35px)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute top-1/3 -right-10 w-16 h-16 rounded-full pointer-events-none"
        style={{ background: 'rgba(220, 130, 133, 0.08)', filter: 'blur(20px)' }}
        animate={{ scale: [1, 1.2, 1], x: [0, 8, 0], y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </motion.div>
  );
}
