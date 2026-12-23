import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Send, Github, Linkedin, Brain, Server, Link2, FileText } from 'lucide-react';
import AsciiParticleCanvas from '@/components/AsciiParticleCanvas';
import MagneticButton from '@/components/MagneticButton';

const ROLES = [
  'Computer Vision & Neural Networks',
  'AI & RAG Pipeline Architect',
  'Vectorization & Deep Learning',
  'Backend & Systems Engineer',
  'Non-Custodial Blockchain Engineer',
];

interface HeroSectionProps {
  isRevealed?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isRevealed = true }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(roleTimer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-fit md:min-h-0 lg:min-h-[85vh] relative flex items-start justify-center pt-20 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 overflow-x-hidden"
    >
      <div className="max-w-6xl w-full mx-auto relative z-10">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Glides in smoothly on load */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={isRevealed ? { x: 0, opacity: 1 } : { x: -40, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 space-y-4 sm:space-y-6 text-left"
          >
            {/* Main Headline */}
            <div className="space-y-2 sm:space-y-3">
              <h1 className="font-display font-normal text-6xl sm:text-8xl lg:text-[6.9rem] tracking-[-0.02em] text-[#064E3B] leading-[1.02]">
                Shebin <em className="italic">T R</em>
              </h1>
              <div className="h-10 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="text-2xl sm:text-[1.85rem] font-normal font-display italic leading-[1.1] text-[#1B3B31]"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Narrative Summary with High Readability & Seniority */}
            <p className="text-base sm:text-lg text-[#26473D] max-w-xl leading-[1.65] font-normal font-sans">
              AI & Systems Engineer specializing in{' '}
              <span className="text-[#064E3B] font-semibold">computer vision & neural network architectures</span>,{' '}
              <span className="text-[#064E3B] font-semibold">high-dimensional vector retrieval</span>, and{' '}
              <span className="text-[#064E3B] font-semibold">non-custodial blockchain infrastructure</span> on BSC and TON. Pursuing B.Tech in Artificial Intelligence & Data Science.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton
                href="#projects"
                variant="primary"
                icon={<ArrowRight className="w-4 h-4 text-[#F8E7C9]" />}
                iconPosition="right"
                className="px-6 py-3 rounded-xl text-sm font-medium text-[#F8E7C9] bg-gradient-to-b from-[#076049] to-[#043D2E] border border-[#0A7A5D]/40 shadow-[inset_0_1px_0_rgba(248,231,201,0.22),inset_0_-1.5px_0_rgba(0,0,0,0.25)] font-sans"
              >
                View Projects
              </MagneticButton>

              <MagneticButton
                href="./Shebin_TR_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="subtle"
                icon={<FileText className="w-4 h-4 text-[#064E3B]" />}
                iconPosition="left"
                className="px-5 py-3 rounded-xl text-sm font-medium text-[#064E3B] bg-[#FFFDF8] hover:bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 transition-colors duration-200 font-sans shadow-xs"
              >
                Resume (PDF)
              </MagneticButton>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#064E3B] bg-[#FFFDF8] hover:bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 transition-all duration-200 font-sans shadow-xs"
              >
                <Send className="w-4 h-4 text-[#064E3B]" />
                <span>Get in Touch</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/modelmschief"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#FFFDF8] hover:bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 text-[#064E3B] transition-colors shadow-xs"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href="https://www.linkedin.com/in/shebin-t-r"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#FFFDF8] hover:bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 text-[#064E3B] transition-colors shadow-xs"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Engineering Pillars */}
            <div className="pt-6 grid grid-cols-3 gap-3 sm:gap-4 border-t border-[#DFCCA8] max-w-lg">
              <div>
                <p className="font-sans font-semibold text-sm sm:text-[15px] leading-[1.2] text-[#064E3B] flex items-center gap-1.5">
                  <Brain className="w-4 h-4 text-[#064E3B] shrink-0" />
                  <span>AI &amp; Vision</span>
                </p>
                <p className="text-[11px] text-[#355348] font-sans mt-1 leading-snug">Neural Nets &amp; Vector RAG</p>
              </div>
              <div>
                <p className="font-sans font-semibold text-sm sm:text-[15px] leading-[1.2] text-[#064E3B] flex items-center gap-1.5">
                  <Server className="w-4 h-4 text-[#064E3B] shrink-0" />
                  <span>Distributed</span>
                </p>
                <p className="text-[11px] text-[#355348] font-sans mt-1 leading-snug">Async Python &amp; Go</p>
              </div>
              <div>
                <p className="font-sans font-semibold text-sm sm:text-[15px] leading-[1.2] text-[#064E3B] flex items-center gap-1.5">
                  <Link2 className="w-4 h-4 text-[#064E3B] shrink-0" />
                  <span>Multi-Chain</span>
                </p>
                <p className="text-[11px] text-[#355348] font-sans mt-1 leading-snug">BSC &amp; TON Direct RPC</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 60 FPS ASCII Particle Physics Portrait (Unaltered) */}
          <div className="md:col-span-5 flex justify-center md:justify-end mt-4 md:mt-0 md:pt-1">
            <AsciiParticleCanvas isRevealed={isRevealed} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
