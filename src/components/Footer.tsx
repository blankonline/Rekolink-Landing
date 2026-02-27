import { motion } from 'motion/react';
import { Linkedin, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/top_bar_logo.png';

const XLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function Footer() {
  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/rekolink', label: 'LinkedIn' },
    { icon: XLogo, href: 'https://x.com/rekolink', label: 'X' },
    { icon: Instagram, href: 'https://www.instagram.com/rekolinkapp', label: 'Instagram' },
    { icon: Mail, href: 'mailto:contact@rekolink.com', label: 'Email' },
  ];

  return (
    <footer className="relative" style={{ background: '#0A0A0A' }}>
      {/* Top gradient border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(140,165,143,0.2), transparent)' }}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={logo}
              alt="Rekolink"
              className="h-5 w-auto mb-3 brightness-0 invert opacity-70"
            />
            <p className="max-w-xs" style={{ fontSize: '13px', lineHeight: '150%', color: 'rgba(250,250,250,0.35)' }}>
              Building trust through verified skills.{' '}
              <span style={{ fontWeight: 600, color: '#8CA58F' }}>Real Trust. Real Recognition.</span>
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(250,250,250,0.4)',
                }}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: 'rgba(140,165,143,0.15)',
                  borderColor: 'rgba(140,165,143,0.3)',
                  color: '#8CA58F',
                }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-3.5 h-3.5" />
              </motion.a>
            ))}
          </motion.div>

          {/* Links & Copyright */}
          <motion.div
            className="flex flex-col items-start md:items-end gap-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                { to: '/privacy', label: 'Privacy Policy' },
                { to: '/terms', label: 'Terms of Service' },
                { to: '/cookies', label: 'Cookie Policy' },
                { to: '/moderation', label: 'Moderation' },
                { to: '/legal', label: 'Legal' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="transition-colors duration-200"
                  style={{ fontSize: '13px', color: 'rgba(250,250,250,0.3)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#8CA58F')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(250,250,250,0.3)')}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <p style={{ fontSize: '12px', color: 'rgba(250,250,250,0.2)' }}>
              &copy; {new Date().getFullYear()} Rekolink. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
