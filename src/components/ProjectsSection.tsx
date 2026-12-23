import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import MagneticButton from '@/components/MagneticButton';
import {
  Github,
  X,
  Bot,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  featured?: boolean;
  featuredBadge?: string;
  shortDesc: string;
  fullDesc: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  architecture: {
    problem: string;
    solution: string;
    flow: string[];
  };
  links: {
    github?: string;
    live?: string;
    telegram?: string;
    bot?: string;
  };
}

const PROJECTS: Project[] = [
  {
    id: 'bsc-gateway',
    title: 'Multi-Chain Non-Custodial Payment Gateway (BSC & TON)',
    category: 'Blockchain & Cryptography',
    featured: true,
    featuredBadge: 'Flagship',
    shortDesc:
      'Non-custodial payment infrastructure for BSC and TON with direct node monitoring and zero third-party intermediaries.',
    fullDesc:
      'Architected a non-custodial multi-chain payment pipeline supporting both Binance Smart Chain (BSC) via raw JSON-RPC and The Open Network (TON) via TonLib and HTTP v2 clients. Users retain private key sovereignty while merchant applications receive on-chain confirmation webhooks.',
    metrics: [
      { label: 'Security Model', value: 'Non-Custodial' },
      { label: 'Supported Chains', value: 'BSC (EVM) + TON' },
      { label: 'Node Ingestion', value: 'Direct RPC / TonLib' },
    ],
    tags: ['BSC JSON-RPC', 'TON SDK', 'Node.js', 'Python', 'Express', 'MongoDB', 'Telegram API'],
    architecture: {
      problem:
        'Traditional crypto gateways enforce custody, charge high fees, and introduce single points of failure via closed-source SaaS APIs.',
      solution:
        'Direct multi-chain node subscription listening to BSC mempool block headers and TON shardchain block updates, verifying raw transaction inputs with zero counterparty risk.',
      flow: [
        'Client requests unique payment session for BSC (BEP-20) or TON',
        'Deterministic deposit address or payment memo generated',
        'Async background daemons monitor BSC mempool and TON shard transactions',
        'Automatic Telegram webhook and database state update on confirmation',
      ],
    },
    links: {
      github: 'https://github.com/ModelMschief/GateWays',
      telegram: 'https://t.me/gojo16s',
    },
  },
  {
    id: 'custom-rag',
    title: 'Modular RAG & Neural Vectorization Engine',
    category: 'AI & Neural Systems',
    shortDesc:
      'Hybrid dense + BM25 retrieval framework with cross-encoder neural re-ranking and dynamic citation tracing.',
    fullDesc:
      'A custom modular neural vectorization and RAG library built for high retrieval fidelity and minimal latency. Implements custom chunking strategies, dense embeddings, BM25 sparse index merging, cross-encoder neural re-ranking, and context compression before LLM generation.',
    metrics: [
      { label: 'Search Method', value: 'Hybrid Dense + BM25' },
      { label: 'Neural Re-Rank', value: 'Cross-Encoder' },
      { label: 'Vector Engine', value: 'ChromaDB / Pinecone' },
    ],
    tags: ['PyTorch', 'Vector Embeddings', 'ChromaDB', 'LangChain', 'FastAPI', 'Python'],
    architecture: {
      problem:
        'Vanilla RAG setups suffer from semantic hallucinations, slow multi-second retrieval times, and context token bloat.',
      solution:
        'Multi-stage pipeline: Recursive character chunking -> Dense vector + BM25 sparse retrieval -> Cross-encoder re-ranking -> Citation generation.',
      flow: [
        'Document ingestion with metadata tagging & chunking',
        'Embedding generation stored in persistent vector collection',
        'Query semantic expansion and multi-index retrieval',
        'Contextual compression and prompt synthesis to LLM',
      ],
    },
    links: {
      github: 'https://github.com/ModelMschief/Mini-Project-Colab',
    },
  },
  {
    id: 'ton-crypto-lib',
    title: 'TON Blockchain Python SDK',
    category: 'Web3 & Decentralized Protocols',
    shortDesc:
      'Async-first Python SDK for TON transactions, address checksumming, and Telegram Mini App payment flows.',
    fullDesc:
      'Engineered a lightweight, async-first Python client library for TON (The Open Network). Eliminates massive dependency overhead while offering typed helpers for TonConnect payload generation and Bag-of-Cells (BOC) deserialization.',
    metrics: [
      { label: 'Architecture', value: 'Pure Asyncio' },
      { label: 'Target Runtime', value: 'Telegram Mini Apps' },
      { label: 'Serialization', value: 'Bag-of-Cells (BOC)' },
    ],
    tags: ['Python 3.11', 'TON Network', 'BOC Serialization', 'Asyncio', 'API'],
    architecture: {
      problem:
        'Existing TON tooling in Python was fragmented, poorly typed, or tied to bloated C-bindings.',
      solution:
        'A clean, modern async library supporting TON HTTP API v2/v4, raw message serialization, and TonConnect signature verifications.',
      flow: [
        'App constructs transfer payload with memo & amount',
        'Library formats BOC structure with CRC32 checksum',
        'Broadcasts through TON lite servers with retry logic',
        'Emits structured transaction status receipts',
      ],
    },
    links: {
      github: 'https://github.com/ModelMschief/Ton-Crypto-Lib',
    },
  },
  {
    id: 'api-platform',
    title: 'Multi-Provider API Gateway Platform',
    category: 'Backend & Cloud Systems',
    shortDesc:
      'Distributed FastAPI gateway routing 5+ microservices for visual inference, vector lookup, and Redis caching.',
    fullDesc:
      'Designed a distributed microservice topology where a FastAPI gateway routes incoming client traffic, enforces rate limiting via Redis token buckets, and dispatches compute-heavy neural network models and visual inference tasks to dedicated Flask worker nodes.',
    metrics: [
      { label: 'Worker Pool', value: 'Decoupled ML Flask' },
      { label: 'Rate Limiter', value: 'Redis Token Bucket' },
      { label: 'Core Gateway', value: 'Asynchronous FastAPI' },
    ],
    tags: ['FastAPI', 'PyTorch / OpenCV', 'Flask', 'Redis', 'Docker', 'Neural Inference'],
    architecture: {
      problem:
        'Monolithic API backends bottleneck when serving compute-heavy ML inferences alongside low-latency CRUD requests.',
      solution:
        'Split architecture: Fast non-blocking asynchronous gateway for auth/caching + decoupled horizontal Flask workers for ML inference.',
      flow: [
        'Incoming request validated with JWT & rate-limited via Redis',
        'Cache hit returns instantaneous cached response',
        'Cache miss dispatched asynchronously to ML worker cluster',
        'Result cached and returned with standard response headers',
      ],
    },
    links: {
      live: 'https://botfusion.kesug.com/',
      github: 'https://github.com/ModelMschief/reactbotfuse',
    },
  },
  {
    id: 'orchestra-ai',
    title: 'OrchestraAI — Developer AI Agent OS',
    category: 'Applied AI & Orchestration',
    shortDesc:
      'Unified runtime for building AI agents with persistent memory, sandboxed tool execution, and model routing.',
    fullDesc:
      'A framework providing developer primitives for multi-agent autonomous orchestration. Features persistent session memory, dynamic tool execution, streaming LLM outputs, and automated prompt optimization.',
    metrics: [
      { label: 'Model Support', value: 'Multi-LLM Unified' },
      { label: 'Memory Engine', value: 'Episodic & Vector' },
      { label: 'Tool Execution', value: 'Sandboxed Runtime' },
    ],
    tags: ['Python', 'Agentic AI', 'Memory Systems', 'Tool Routing', 'FastAPI'],
    architecture: {
      problem:
        'Building autonomous agents requires stitching fragmented libraries for memory, function execution, and state persistence.',
      solution:
        'A unified single-runtime API providing long-term vector memory, automatic tool sandboxing, and reliable output schemas.',
      flow: [
        'Developer defines tools & memory retention window',
        'Agent intercepts prompt and fetches relevant historical vectors',
        'Executes required tool calls with sandboxed parameters',
        'Emits validated typed response payload to client',
      ],
    },
    links: {
      github: 'https://github.com/ModelMschief/OrchestraAI',
    },
  },
  {
    id: 'telegram-automation',
    title: 'Telegram Payment & Group Management Bot',
    category: 'Fintech & Community Management',
    shortDesc:
      'Automated subscription billing, access control, and real-time MongoDB sync for high-traffic Telegram groups.',
    fullDesc:
      'Production daemon engineered for Telegram communities, orchestrating automated member onboarding, payment verification, recurring subscription state, and automated kick/invite group management with zero dropped webhooks.',
    metrics: [
      { label: 'Core Engine', value: 'Telegram Bot API' },
      { label: 'Persistence', value: 'MongoDB ACID' },
      { label: 'Capabilities', value: 'Payments & Group Admin' },
    ],
    tags: ['Telegram Bot API', 'Payment Gateways', 'Group Management', 'Asyncio', 'MongoDB'],
    architecture: {
      problem:
        'Managing high-traffic paid Telegram groups manually or with slow synchronous bots leads to dropped webhooks, missed payments, and delayed access grants.',
      solution:
        'Decoupled asynchronous webhook receiver paired with atomic Motor MongoDB transactions and automated Telegram admin permission triggers.',
      flow: [
        'Telegram server pushes webhook payment/command payload',
        'Async daemon validates transaction signature and membership tier',
        'Atomic MongoDB record update with timestamped subscription expiry',
        'Automatic group invite link dispatch or scheduled access revocation',
      ],
    },
    links: {
      github: 'https://github.com/ModelMschief/premium',
      telegram: 'https://t.me/gojo16s',
      bot: 'https://t.me/dealmanybot',
    },
  },
];

export const ProjectsSection = () => {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const isMobile = useIsMobile();

  // Modal accessibility: Escape-to-close + body scroll lock
  useEffect(() => {
    if (!activeModalProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModalProject]);

  const renderProjectCard = (project: Project, index: number, compact = false) => {
    const num = String(index + 1).padStart(2, '0');
    const fromLeft = index % 2 === 0;

    return (
      <motion.div
        key={project.id}
        initial={{
          opacity: 0,
          x: fromLeft ? (isMobile ? -44 : -92) : (isMobile ? 44 : 92),
          scale: 0.975,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          scale: 1,
        }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: isMobile ? 0.65 : 0.95,
          ease: [0.19, 1, 0.22, 1],
        }}
      >
        <div
          onClick={() => setActiveModalProject(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setActiveModalProject(project);
            }
          }}
          className="uiverse-border-trace group relative z-10 hover:z-20 overflow-hidden rounded-2xl bg-[#FFFDF8]/78 backdrop-blur-md border border-[#DFCCA8] hover:border-[#064E3B]/55 hover:-translate-y-1.5 hover:scale-[1.022] px-6 sm:px-8 py-6 sm:py-7 shadow-[0_4px_24px_rgba(6,78,59,0.04)] hover:shadow-[0_24px_50px_-10px_rgba(6,78,59,0.16)] cursor-pointer transition-all duration-300 ease-out will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B]/40"
        >
          {/* Soft Hover Emerald Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 w-60 h-60 rounded-full bg-[#064E3B]/[0.07] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          <div
            className={`relative z-10 grid grid-cols-1 gap-4 items-start ${
              compact
                ? 'md:grid-cols-12 md:gap-5 md:items-center'
                : 'lg:grid-cols-12 lg:gap-6 lg:items-center'
            }`}
          >
            {/* Index + Title */}
            <div
              className={`${
                compact ? 'md:col-span-7' : 'lg:col-span-6'
              } flex items-baseline gap-4 sm:gap-5`}
            >
              <span className="text-xs font-sans font-semibold text-[#355348] tabular-nums shrink-0">
                {num}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-1">
                  <span className="text-[11px] font-sans font-medium text-[#355348] tracking-wide uppercase">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[10px] font-sans font-semibold text-[#064E3B] tracking-wider uppercase">
                      · {project.featuredBadge || 'Flagship'}
                    </span>
                  )}
                </div>
                <h3
                  className={`font-display font-normal tracking-[-0.015em] leading-[1.08] text-[#064E3B] ${
                    compact ? 'text-2xl sm:text-[1.95rem]' : 'text-3xl sm:text-[2.25rem]'
                  }`}
                >
                  {project.title}
                </h3>
              </div>
            </div>

            {/* High-Contrast One-line Outcome */}
            <div className={`${compact ? 'md:col-span-5' : 'lg:col-span-4'} pl-8 md:pl-0`}>
              <p className="text-sm text-[#152922] font-sans leading-[1.6]">
                {project.shortDesc}
              </p>
              {compact && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#064E3B] whitespace-nowrap">
                    <span>View Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="flex items-center gap-3 text-[11px] font-sans font-medium text-[#355348]">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#064E3B] transition-colors"
                      >
                        GitHub
                      </a>
                    )}
                    {project.links.bot && (
                      <a
                        href={project.links.bot}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#064E3B] font-semibold transition-colors"
                      >
                        Live Bot
                      </a>
                    )}
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#064E3B] transition-colors"
                      >
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Action Arrow + Quick Links (full-width rows) */}
            {!compact && (
              <div className="lg:col-span-2 pl-8 lg:pl-0 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#064E3B] whitespace-nowrap">
                  <span>View Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <div className="flex items-center gap-3 text-[11px] font-sans font-medium text-[#355348]">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-[#064E3B] transition-colors"
                    >
                      GitHub
                    </a>
                  )}
                  {project.links.bot && (
                    <a
                      href={project.links.bot}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-[#064E3B] font-semibold transition-colors"
                    >
                      Live Bot
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-[#064E3B] transition-colors"
                    >
                      Demo
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="projects" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Split: Heading + First 2 Cards (Left) | Tall 3D Cube Stack (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-stretch mb-4">
          <div className="lg:col-span-8 flex flex-col">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="mb-10 sm:mb-12"
            >
              <h2 className="font-display font-normal text-5xl sm:text-6xl lg:text-[4.6rem] tracking-[-0.015em] text-[#064E3B] leading-[1.05]">
                Production Architectures
              </h2>
              <p className="text-[#152922] max-w-2xl text-base sm:text-lg mt-3 font-normal font-sans leading-[1.65]">
                Selected systems across decentralized execution, neural retrieval, and high-concurrency microservices. Click any row to inspect the architecture blueprint.
              </p>
            </motion.div>

            {/* First 2 Frosted Horizontal Glass Rows */}
            <div className="space-y-4">
              {PROJECTS.slice(0, 2).map((project, index) =>
                renderProjectCard(project, index, true),
              )}
            </div>
          </div>

          {/* Tall Theme-Matched Isometric Cube Accent spanning Header → Card 02 (desktop only) */}
          <div
            className="hidden lg:flex lg:col-span-4 items-center justify-center"
            aria-hidden="true"
          >
            <div className="iso-cubes-stage">
              <div className="iso-cubes-loop">
                <div className="iso-cube-item" />
                <div className="iso-cube-item" />
                <div className="iso-cube-item" />
                <div className="iso-cube-item" />
                <div className="iso-cube-item" />
                <div className="iso-cube-item" />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Breaker Card (03 — TON Blockchain Python SDK) */}
        <div className="mb-4">
          {PROJECTS.slice(2, 3).map((project) =>
            renderProjectCard(project, 2, false),
          )}
        </div>

        {/* Bottom Split: 3D Dropping Blocks Animation (Left) | Cards 04–06 (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-stretch">
          <div
            className="hidden lg:flex lg:col-span-4 items-center justify-center overflow-hidden"
            aria-hidden="true"
          >
            <div className="uiverse-boxes-loader">
              <div className="ubl-box ubl-box0"><div /></div>
              <div className="ubl-box ubl-box1"><div /></div>
              <div className="ubl-box ubl-box2"><div /></div>
              <div className="ubl-box ubl-box3"><div /></div>
              <div className="ubl-box ubl-box4"><div /></div>
              <div className="ubl-box ubl-box5"><div /></div>
              <div className="ubl-box ubl-box6"><div /></div>
              <div className="ubl-box ubl-box7"><div /></div>
              <div className="ubl-ground"><div /></div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {PROJECTS.slice(3).map((project, idx) =>
              renderProjectCard(project, idx + 3, true),
            )}
          </div>
        </div>
      </div>

      {/* Architecture Deep-Dive Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalProject(null)}
              className="fixed inset-0 bg-[#064E3B]/40 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              className="relative max-w-2xl w-full rounded-2xl bg-[#FFFDF8] border border-[#DFCCA8] p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto space-y-6 text-left"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DFCCA8]">
                <div>
                  <span className="text-xs font-sans text-[#064E3B] uppercase font-medium tracking-wider">
                    Architecture Blueprint
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-display font-normal text-3xl leading-[1.1] text-[#064E3B] mt-1"
                  >
                    {activeModalProject.title}
                  </h3>
                  <p className="text-sm font-sans text-[#152922] leading-[1.65] mt-2">
                    {activeModalProject.fullDesc}
                  </p>
                </div>
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="p-2 rounded-lg bg-[#FAF3E5] text-[#064E3B] hover:bg-[#F0E5D0] border border-[#DFCCA8] transition-colors cursor-pointer shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Key Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 pb-4 border-b border-[#DFCCA8]/70">
                {activeModalProject.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-xs sm:text-sm font-semibold text-[#064E3B] font-sans tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-[#4D6D62] font-sans mt-0.5">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem vs Solution */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FDF6ED] border border-[#EAD5BE]">
                  <p className="text-xs font-sans text-[#8C3D2B] font-semibold mb-1 uppercase tracking-wider">
                    Challenge &amp; Bottleneck
                  </p>
                  <p className="text-xs text-[#2D4E42] leading-[1.65] font-normal font-sans">
                    {activeModalProject.architecture.problem}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#EAF3EE] border border-[#B7D8CD]">
                  <p className="text-xs font-sans text-[#064E3B] font-semibold mb-1 uppercase tracking-wider">
                    Engineered Solution
                  </p>
                  <p className="text-xs text-[#1B3B31] leading-[1.65] font-normal font-sans">
                    {activeModalProject.architecture.solution}
                  </p>
                </div>
              </div>

              {/* Data Flow Pipeline */}
              <div>
                <h4 className="text-xs font-sans text-[#4D6D62] uppercase mb-3 font-medium tracking-wider">
                  Data Flow Pipeline
                </h4>
                <div className="border-t border-[#DFCCA8]/70 font-sans text-xs">
                  {activeModalProject.architecture.flow.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 py-3 border-b border-[#DFCCA8]/70 text-[#1B3B31] leading-[1.6]"
                    >
                      <span className="text-[#064E3B] font-semibold tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack */}
              <p className="text-xs font-sans text-[#4D6D62]">
                {activeModalProject.tags.join(' · ')}
              </p>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#DFCCA8]">
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-4 py-2 rounded-xl bg-[#FAF3E5] hover:bg-[#F0E5D0] text-xs font-sans font-medium text-[#064E3B] border border-[#DFCCA8] transition-colors cursor-pointer"
                >
                  Close
                </button>
                {activeModalProject.links.github && (
                  <MagneticButton
                    href={activeModalProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="subtle"
                    icon={<Github className="w-3.5 h-3.5" />}
                    iconPosition="left"
                    className="px-4 py-2 rounded-xl bg-gradient-to-b from-[#076049] to-[#043D2E] text-[#F8E7C9] text-xs font-sans font-medium shadow-sm border border-[#0A7A5D]/40"
                  >
                    View Repository
                  </MagneticButton>
                )}
                {activeModalProject.links.bot && (
                  <MagneticButton
                    href={activeModalProject.links.bot}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="subtle"
                    icon={<Bot className="w-3.5 h-3.5" />}
                    iconPosition="left"
                    className="px-4 py-2 rounded-xl bg-gradient-to-b from-[#076049] to-[#043D2E] text-[#F8E7C9] text-xs font-sans font-medium shadow-sm border border-[#0A7A5D]/40"
                  >
                    Test Live Bot
                  </MagneticButton>
                )}
                {activeModalProject.links.live && (
                  <MagneticButton
                    href={activeModalProject.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="subtle"
                    icon={<ExternalLink className="w-3.5 h-3.5" />}
                    iconPosition="left"
                    className="px-4 py-2 rounded-xl bg-gradient-to-b from-[#076049] to-[#043D2E] text-[#F8E7C9] text-xs font-sans font-medium shadow-sm border border-[#0A7A5D]/40"
                  >
                    Open Live Demo
                  </MagneticButton>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
