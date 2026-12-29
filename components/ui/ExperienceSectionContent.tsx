'use client';

import React, { useEffect, useState } from 'react';
import { butler } from '@/lib/butler/engine';
import { motion } from 'framer-motion';
import {
  Activity,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Mic,
} from 'lucide-react';

const experiences = [
  {
    pid: 'PID_1024',
    company: 'WellnessLiving',
    role: 'Senior AI Engineer',
    location: 'Bengaluru, India',
    period: 'APR 2025 - PRESENT',
    status: 'VOICE_AI_PROD',
    isActive: true,
    color: 'rose',
    summary:
      'Voice AI, end-of-turn detection, agentic software factory, MCP text-to-SQL, and GPU speech inference.',
    impact: [
      { value: '8,000', label: 'businesses rolled out' },
      { value: '60,000', label: 'calls per month' },
      { value: '78%', label: 'bookings without staff' },
    ],
    highlights: [
      {
        label: 'End-of-turn model',
        detail:
          'Fine-tuned a Whisper-tiny end-of-turn model on 66,108 labeled pauses, reaching 1.24 s mean end-of-turn latency at 5% false interruptions on LiveKit English eot-bench. Exported to CPU ONNX and deployed as a LiveKit StreamingTurnDetector plugin, about 130 ms per pause on 2 x86 threads',
      },
      {
        label: 'Voice-agent runtime',
        detail:
          'Architected the multi-tenant voice-agent runtime on LiveKit and LangGraph for about 8,000 businesses. Calls resolved the tenant, retrieved policies, and booked via typed tools with confirmation before write. Streaming STT/TTS and barge-in held latency; failed bookings handed off with transcript and tool state. 60,000 calls/month; 78% of booking requests completed without staff',
      },
      {
        label: 'Software factory',
        detail:
          'Architected an agentic software factory on Moyai and Temporal. Agents reproduce Jira bugs, verify fixes in gVisor-isolated OpenSandbox pods on Amazon EKS, and open draft PRs with before-and-after test results',
      },
      {
        label: 'WebSocket gateways',
        detail:
          'Built thin WebSocket gateways for web and in-app chat that scale independently of LLM inference. Shared Redis sessions let users reconnect to any replica, and Redis Streams keeps browser tabs in sync across replicas',
      },
      {
        label: 'MCP text-to-SQL',
        detail:
          'Designed an MCP server for natural language queries on Redshift. An LLM selects from 237 measures across 66 dbt semantic models. A deterministic compiler applies tenant filters and aggregates before joins to avoid double counting',
      },
      {
        label: 'Qwen3-ASR',
        detail:
          'Self-hosted Qwen3-ASR-1.7B with vLLM on Kubernetes GPUs, cutting transcription cost per audio minute by 25%. On 200 local test clips, p95 latency was 453 ms for Mandarin and 328 ms for Cantonese',
      },
      {
        label: 'LLM-as-a-judge',
        detail:
          'Built an LLM-as-a-judge pipeline that scores multi-turn task completion against tool outputs. Used a human-labeled golden dataset to evaluate voice agents and validate the judge via intent macro-F1 and call outcome accuracy',
      },
    ],
    tech: ['LIVEKIT', 'LANGGRAPH', 'WHISPER', 'VLLM', 'MCP', 'TEMPORAL'],
  },
  {
    pid: 'PID_0892',
    company: 'Kusho',
    role: 'Founding Software Engineer',
    location: 'Bengaluru, India',
    period: 'AUG 2023 - APR 2025',
    status: 'DEVTOOLS_SCALE',
    isActive: false,
    color: 'amber',
    summary:
      'LLM API test generation, specification compilers, distributed DAG execution, and automated browser testing.',
    impact: [
      { value: '1,000+', label: 'businesses served' },
      { value: '3x', label: 'test coverage' },
      { value: '70%', label: 'less manual QA' },
    ],
    highlights: [
      {
        label: 'Spec compiler',
        detail:
          'Wrote a compiler translating Postman, OpenAPI, GraphQL, and Protobuf specs into a common execution graph for one LLM test-generation pipeline',
      },
      {
        label: 'Distributed test runner',
        detail:
          'Built a distributed API test runner for 1,000+ businesses using Redis-backed RQ workers to execute independent workflow DAG steps in parallel',
      },
      {
        label: 'Playwright recorder',
        detail:
          'Built a Chrome extension that converts browser sessions into Playwright tests with stability-ranked selectors, tripling test coverage and cutting manual QA by 70%',
      },
    ],
    tech: [
      'REDIS_RQ',
      'PLAYWRIGHT',
      'OPENAPI',
      'GRAPHQL',
      'PROTOBUF',
      'LLM_APIS',
    ],
  },
  {
    pid: 'PID_0441',
    company: 'Castler',
    role: 'Full Stack Developer',
    location: 'Delhi, India',
    period: 'MAY 2021 - AUG 2023',
    status: 'PAYMENTS_SCALE',
    isActive: false,
    color: 'orange',
    summary:
      'UPI/IMPS payment APIs, idempotent retries, ledger reconciliation, and a MongoDB to MySQL migration.',
    impact: [
      { value: 'INR 50Cr+', label: 'monthly volume' },
      { value: '2M+', label: 'transactions' },
      { value: '<200ms', label: 'payment latency' },
    ],
    highlights: [
      {
        label: 'UPI/IMPS APIs',
        detail:
          'Built UPI/IMPS APIs processing 2M+ transactions worth over INR 50 crore monthly at sub-200 ms API latency. Replacing polling with events and resizing containers cut infrastructure costs by 35%',
      },
      {
        label: 'Idempotent retries',
        detail:
          'Prevented duplicate charges on retries with idempotency keys. Automated reconciliation across gateway responses, bank callbacks and ledger entries to recover payments left pending after timeouts',
      },
      {
        label: 'MongoDB to MySQL',
        detail:
          'Led a zero-downtime migration of 200 GB from MongoDB to MySQL using dual writes and Airflow reconciliation. Queries ran 40% faster and infrastructure costs fell 25%',
      },
    ],
    tech: ['UPI', 'IMPS', 'MYSQL', 'MONGODB', 'AIRFLOW', 'REDIS'],
  },
];

const colorConfig = {
  rose: {
    border: 'border-rose-800',
    text: 'text-rose-300',
    dim: 'text-rose-500',
    dot: 'bg-rose-500',
    tag: 'bg-rose-950/80 border-rose-900 text-rose-200',
    glow: 'shadow-[0_0_50px_-24px_rgba(255,51,102,0.9)]',
    accent: '#ff3366',
  },
  amber: {
    border: 'border-yellow-800',
    text: 'text-yellow-300',
    dim: 'text-yellow-500',
    dot: 'bg-yellow-400',
    tag: 'bg-yellow-950/80 border-yellow-900 text-yellow-200',
    glow: 'shadow-[0_0_50px_-24px_rgba(255,204,0,0.9)]',
    accent: '#ffcc00',
  },
  orange: {
    border: 'border-orange-800',
    text: 'text-orange-300',
    dim: 'text-orange-500',
    dot: 'bg-orange-500',
    tag: 'bg-orange-950/80 border-orange-900 text-orange-200',
    glow: 'shadow-[0_0_50px_-24px_rgba(255,85,0,0.9)]',
    accent: '#ff5500',
  },
};

interface ExperienceSectionContentProps {
  activeIndex: number;
  onSlideChange: (index: number) => void;
}

export default function ExperienceSectionContent({
  activeIndex,
  onSlideChange,
}: ExperienceSectionContentProps) {
  const activeExperience = experiences[activeIndex];
  const currentColors =
    colorConfig[activeExperience.color as keyof typeof colorConfig];
  const [selectedHighlight, setSelectedHighlight] = useState(0);

  useEffect(() => {
    setSelectedHighlight(0);
  }, [activeIndex]);

  const activeHighlight = activeExperience.highlights[selectedHighlight];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-0 z-[1] transition-colors duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 18% 45%, ${currentColors.accent}20, transparent 32%), linear-gradient(90deg, ${currentColors.accent}16, transparent 42%)`,
        }}
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-background via-background/30 to-background/80 pointer-events-none" />

      <div className="relative z-20 flex h-full flex-col px-4 pb-20 pt-4 sm:px-6 sm:pb-20 md:px-10 md:py-9">
        <div className="mb-3 flex items-start justify-between gap-4 md:mb-5">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <div
              className={`flex h-11 w-11 items-center justify-center border bg-neutral-950/85 ${currentColors.border}`}
            >
              <Activity size={19} className={currentColors.text} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white md:text-3xl">
                Experience
              </h2>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500">Work trajectory</p>
                <button
                  type="button"
                  onClick={() => butler.open()}
                  className="inline-flex items-center gap-1.5 border border-rose-900/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-rose-300 transition-colors hover:border-rose-700 hover:text-rose-200"
                >
                  <Mic size={11} aria-hidden="true" />
                  Ask the butler
                </button>
              </div>
            </div>
          </motion.div>

          <div className="text-right">
            <span
              className={`text-3xl font-black md:text-5xl ${currentColors.text}`}
            >
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="mx-1 text-xl text-slate-600 md:text-2xl">/</span>
            <span className="text-xl text-slate-500 md:text-2xl">
              {String(experiences.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 gap-4 md:grid-cols-[200px_minmax(0,1fr)]">
          <nav className="hidden md:block">
            <div className="relative h-full border-l border-neutral-800 pl-5">
              <div
                className="absolute left-[-1px] top-0 w-px transition-all duration-500"
                style={{
                  height: `${((activeIndex + 1) / experiences.length) * 100}%`,
                  backgroundColor: currentColors.accent,
                }}
              />
              <div className="space-y-4">
                {experiences.map((exp, index) => {
                  const colors =
                    colorConfig[exp.color as keyof typeof colorConfig];
                  const isActive = activeIndex === index;

                  return (
                    <button
                      key={exp.pid}
                      onClick={() => onSlideChange(index)}
                      className="group block w-full text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition-transform ${
                            isActive ? colors.dot : 'bg-slate-700'
                          }`}
                          style={{
                            boxShadow: isActive
                              ? `0 0 16px ${colors.accent}`
                              : 'none',
                          }}
                        />
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                            isActive
                              ? colors.text
                              : 'text-slate-600 group-hover:text-slate-400'
                          }`}
                        >
                          {exp.company}
                        </span>
                      </div>
                      <div className="mt-2 pl-5 text-xs leading-relaxed text-slate-500">
                        {exp.period}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          <motion.section
            key={activeExperience.pid}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35 }}
            className={`flex min-h-0 flex-col overflow-hidden border bg-neutral-950/82 p-4 backdrop-blur-sm sm:p-5 ${currentColors.border} ${currentColors.glow}`}
          >
            <div className="mb-2 hidden shrink-0 flex-wrap items-center gap-2 md:mb-3 md:flex">
              {activeExperience.isActive && (
                <span className="inline-flex items-center gap-2 border border-green-900 bg-green-950/80 px-2.5 py-1 font-mono text-[10px] text-green-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                  Current
                </span>
              )}
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                {activeExperience.pid}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
                {activeExperience.status}
              </span>
            </div>

            <h3 className="max-w-3xl shrink-0 text-xl font-black leading-tight text-white sm:text-3xl">
              {activeExperience.role}
            </h3>

            <div className="mt-2 flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1">
              <span
                className={`inline-flex items-center gap-2 font-mono text-sm font-bold sm:text-lg ${currentColors.text}`}
              >
                <Building2 size={17} />
                {activeExperience.company}
              </span>
              <span className="hidden items-center gap-2 font-mono text-xs text-slate-400 sm:inline-flex">
                <MapPin size={14} />
                {activeExperience.location}
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
                <Calendar size={14} />
                {activeExperience.period}
              </span>
            </div>

            <p className="mt-2 hidden max-w-4xl shrink-0 text-sm leading-relaxed text-slate-400 md:block">
              {activeExperience.summary}
            </p>

            <div className="mt-2 flex shrink-0 flex-wrap gap-x-4 gap-y-1 md:mt-3 md:gap-x-5">
              {activeExperience.impact.map((item) => (
                <div key={item.value} className="flex items-baseline gap-1.5 md:gap-2">
                  <span className={`text-base font-black md:text-lg ${currentColors.text}`}>
                    {item.value}
                  </span>
                  <span className="hidden text-[11px] text-slate-500 sm:inline">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-2 flex min-h-0 flex-1 flex-col gap-2 overflow-hidden md:mt-3 md:grid md:grid-cols-[minmax(168px,220px)_minmax(0,1fr)] md:gap-3">
              <div className="flex shrink-0 items-center justify-between gap-2 md:hidden">
                <button
                  type="button"
                  aria-label="Previous highlight"
                  onClick={() =>
                    setSelectedHighlight(
                      (selectedHighlight + activeExperience.highlights.length - 1) %
                        activeExperience.highlights.length
                    )
                  }
                  className="border border-neutral-800 p-1.5 text-slate-300"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="min-w-0 text-center">
                  <div className="truncate text-sm font-medium text-white">
                    {activeHighlight.label}
                  </div>
                  <div className="font-mono text-[10px] text-slate-500">
                    {selectedHighlight + 1} / {activeExperience.highlights.length}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Next highlight"
                  onClick={() =>
                    setSelectedHighlight(
                      (selectedHighlight + 1) % activeExperience.highlights.length
                    )
                  }
                  className="border border-neutral-800 p-1.5 text-slate-300"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="hidden shrink-0 flex-wrap content-start gap-1 md:flex md:flex-col md:flex-nowrap">
                {activeExperience.highlights.map((point, index) => {
                  const selected = selectedHighlight === index;
                  return (
                    <button
                      key={point.label}
                      type="button"
                      onClick={() => setSelectedHighlight(index)}
                      className={`border px-2 py-1 text-left text-[11px] transition-colors md:w-full md:px-2.5 md:py-1.5 md:text-sm ${
                        selected
                          ? `${currentColors.border} bg-black/40 text-white`
                          : 'border-neutral-800/80 bg-black/15 text-slate-400 hover:border-neutral-700 hover:text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <ChevronRight
                          size={13}
                          className={`hidden shrink-0 md:block ${
                            selected ? currentColors.text : 'text-slate-600'
                          }`}
                        />
                        {point.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="min-h-0 flex-1 overflow-hidden border border-neutral-800/80 bg-black/25 p-2.5 md:p-4">
                <div
                  className={`hidden font-mono text-[10px] uppercase tracking-[0.18em] md:block ${currentColors.text}`}
                >
                  {activeHighlight.label}
                </div>
                <p className="text-[11px] leading-snug text-slate-300 md:mt-2 md:text-sm md:leading-relaxed">
                  {activeHighlight.detail}
                </p>
              </div>
            </div>

            <div className="mt-2 hidden shrink-0 flex-wrap gap-1.5 md:mt-3 md:flex md:gap-2">
              {activeExperience.tech.map((tech) => (
                <span
                  key={tech}
                  className={`border px-2.5 py-1.5 font-mono text-[10px] ${currentColors.tag}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.section>
        </div>

        <div className="absolute bottom-[4.25rem] left-1/2 z-20 flex -translate-x-1/2 gap-4 md:hidden">
          {experiences.map((exp, index) => {
            const colors = colorConfig[exp.color as keyof typeof colorConfig];
            return (
              <button
                key={exp.pid}
                onClick={() => onSlideChange(index)}
                className="p-2"
                aria-label={`Show ${exp.company}`}
              >
                <span
                  className={`block h-3 w-3 rounded-full ${
                    index === activeIndex ? colors.dot : 'bg-slate-700'
                  }`}
                  style={{
                    boxShadow:
                      index === activeIndex
                        ? `0 0 14px ${colors.accent}`
                        : 'none',
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
