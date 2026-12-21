import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface CapabilityRow {
  id: string;
  index: string;
  title: string;
  domain: string;
  statement: string;
  stack: string[];
}

const CAPABILITIES: CapabilityRow[] = [
  {
    id: 'vision-ai',
    index: '01',
    title: 'Computer Vision & Deep Learning',
    domain: 'Neural Architectures & Inference',
    statement:
      'Designing convolutional feature extractors, training custom object detection backbones, and deploying real-time visual inference pipelines.',
    stack: ['PyTorch', 'OpenCV', 'YOLO', 'Scikit-Learn', 'TorchVision'],
  },
  {
    id: 'neural-rag',
    index: '02',
    title: 'High-Dim Vectorization & RAG',
    domain: 'Hybrid Search & Neural Re-Ranking',
    statement:
      'Engineering low-latency retrieval pipelines merging dense embeddings with sparse BM25 indices, cross-encoder re-ranking, and context compression.',
    stack: ['ChromaDB', 'Pinecone', 'LangChain', 'FastAPI', 'HuggingFace'],
  },
  {
    id: 'concurrency-backend',
    index: '03',
    title: 'Concurrent Backends & In-Memory',
    domain: 'Asynchronous Microservices',
    statement:
      'Architecting non-blocking asynchronous APIs and high-concurrency compiled microservices with low-latency caching and token-bucket rate limiting.',
    stack: ['Python', 'FastAPI', 'Go (Golang)', 'Redis', 'Pydantic'],
  },
  {
    id: 'web3-protocols',
    index: '04',
    title: 'Decentralized Nodes & Cloud Infra',
    domain: 'Multi-Chain RPC & Deployment',
    statement:
      'Connecting directly to blockchain full nodes and shardchains for zero-custody settlement, backed by containerized Linux cloud daemons.',
    stack: ['BSC EVM', 'TON SDK', 'Docker', 'Google Cloud', 'Linux'],
  },
];

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'vision-ai', label: 'Vision' },
  { id: 'neural-rag', label: 'RAG' },
  { id: 'concurrency-backend', label: 'Backends' },
  { id: 'web3-protocols', label: 'Nodes & Cloud' },
];

export const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const isMobile = useIsMobile();

  const visibleCapabilities =
    activeTab === 'all'
      ? CAPABILITIES
      : CAPABILITIES.filter((c) => c.id === activeTab);

  return (
    <section id="skills" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div>
            <h2 className="font-display font-normal text-5xl sm:text-6xl lg:text-[4.6rem] tracking-[-0.015em] text-[#064E3B] leading-[1.05]">
              Technical Capabilities
            </h2>
            <p className="text-[#152922] max-w-xl text-base sm:text-lg mt-3 font-normal font-sans leading-[1.65]">
              Core engineering disciplines across deep learning, neural retrieval, high-concurrency backends, and decentralized nodes.
            </p>
          </div>

          {/* Glass Segmented Pill Filter Bar */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#FFFDF8]/85 backdrop-blur-md border border-[#DFCCA8] shadow-[0_4px_20px_rgba(6,78,59,0.04)]">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-sans tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#F8E7C9] font-medium'
                      : 'text-[#355348] hover:text-[#064E3B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillPill"
                      className="absolute inset-0 rounded-full bg-[#064E3B]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Frosted Horizontal Glass Rows */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {visibleCapabilities.map((item, idx) => {
              const fromLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={`${activeTab}-${item.id}`}
                  initial={{
                    opacity: 0,
                    x: fromLeft ? (isMobile ? -60 : -140) : (isMobile ? 60 : 140),
                    scale: 0.97,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                  }}
                  exit={{ opacity: 0, y: -8 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: isMobile ? 0.65 : 0.95,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                >
                  <div className="uiverse-border-trace group relative z-10 hover:z-20 overflow-hidden rounded-2xl bg-[#FFFDF8]/78 backdrop-blur-md border border-[#DFCCA8] hover:border-[#064E3B]/55 hover:-translate-y-1.5 hover:scale-[1.022] px-6 sm:px-8 py-6 sm:py-7 shadow-[0_4px_24px_rgba(6,78,59,0.04)] hover:shadow-[0_24px_50px_-10px_rgba(6,78,59,0.16)] transition-all duration-300 ease-out will-change-transform">
                    {/* Soft Hover Emerald Glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#064E3B]/[0.07] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
                      {/* Left Column: Index + Instrument Serif Title */}
                      <div className="md:col-span-5 flex items-baseline gap-4 sm:gap-5">
                        <span className="text-xs font-sans font-semibold text-[#355348] tabular-nums shrink-0">
                          {item.index}
                        </span>
                        <div>
                          <h3 className="font-display font-normal text-3xl sm:text-[2.15rem] text-[#064E3B] tracking-[-0.015em] leading-[1.08]">
                            {item.title}
                          </h3>
                          <p className="text-xs font-sans font-medium text-[#355348] mt-1">
                            {item.domain}
                          </p>
                        </div>
                      </div>

                      {/* Right Column: High-Contrast Summary + Clean Stack */}
                      <div className="md:col-span-7 space-y-3 pl-8 md:pl-0">
                        <p className="text-sm sm:text-[15px] text-[#152922] font-sans leading-[1.65] max-w-2xl">
                          {item.statement}
                        </p>
                        <p className="text-xs font-sans font-medium text-[#064E3B] tracking-wide">
                          {item.stack.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
