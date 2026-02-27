import { Hero } from '../components/Hero';
import { ValueBeSeen } from '../components/ValueBeSeen';
import { ValueGrowth } from '../components/ValueGrowth';
import { AnimatedGraph } from '../components/AnimatedGraph';
import { ValuePotential } from '../components/ValuePotential';
import { ValueHuman } from '../components/ValueHuman';
import { SocialProof } from '../components/SocialProof';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { ScrollProgress } from '../components/ScrollProgress';
import { SectionDivider } from '../components/SectionDivider';

export function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden relative" style={{ background: '#0A0A0A' }}>
      <ScrollProgress />

      <div className="relative z-10">
        {/* Dark: Hero */}
        <Hero />

        {/* Dark interstitial (after dark hero, before light ValueBeSeen) */}
        <ScrollRevealText
          text="In a world of noise, authentic recognition is the new currency."
          highlight="is the new currency"
          position="center"
          theme="dark"
        />

        <SectionDivider theme="light" />

        {/* Light: ValueBeSeen */}
        <ValueBeSeen />

        {/* Light interstitial (after light ValueBeSeen, before dark ValueGrowth) */}
        <ScrollRevealText
          text="Every skill tells a story. Make yours heard."
          highlight="Make yours heard"
          position="right"
          theme="light"
        />

        <SectionDivider theme="dark" />

        {/* Dark: ValueGrowth */}
        <ValueGrowth />

        <SectionDivider theme="light" />

        {/* Light: AnimatedGraph */}
        <AnimatedGraph />

        {/* Light interstitial (before dark ValuePotential) */}
        <ScrollRevealText
          text="Your potential isn't just a promise. It's proof."
          highlight="It's proof"
          position="left"
          theme="light"
        />

        <SectionDivider theme="dark" />

        {/* Dark: ValuePotential */}
        <ValuePotential />

        {/* Dark interstitial (before dark ValueHuman) */}
        <ScrollRevealText
          text="Beyond the resume. Beyond the algorithm. This is you."
          highlight="This is you"
          position="center"
          theme="dark"
        />

        <SectionDivider theme="dark" />

        {/* Dark: ValueHuman */}
        <ValueHuman />

        <SectionDivider theme="light" />

        {/* Light: SocialProof */}
        <SocialProof />

        {/* Dark: FinalCTA + Footer (seamless) */}
        <FinalCTA />
        <Footer />
      </div>
    </div>
  );
}
