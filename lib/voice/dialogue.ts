import type { Topic } from '@/lib/voice/types';

export interface DialogueMemory {
  lastTopic: Topic | null;
  lastKey: string | null;
  beats: Partial<Record<Topic, number>>;
}

type Job = 'wellness' | 'kusho' | 'castler';

interface Cue {
  id: string;
  phrases: string[];
  weight: number;
  topic: Topic;
  beat?: number;
  text?: string;
}

const JOBS: Job[] = ['wellness', 'kusho', 'castler'];

const BEATS: Record<Job, string[]> = {
  wellness: [
    'Right now I am a Senior AI Engineer at WellnessLiving, in Bengaluru. I started in April 2025. I architected the multi-tenant voice-agent runtime on LiveKit and LangGraph for about 8,000 businesses.',
    'I fine-tuned a Whisper-tiny end-of-turn model on 66,108 labeled pauses. On LiveKit English eot-bench it reached 1.24 seconds mean end-of-turn latency at 5 percent false interruptions. Smart Turn v3.2 was 1.38 seconds, and Silero was 1.58 seconds.',
    'I exported that model to CPU ONNX and deployed it in production as a LiveKit StreamingTurnDetector plugin. It takes about 130 milliseconds per pause on 2 x86 threads.',
    'Calls resolved the tenant, retrieved policies, and booked via typed tools with confirmation before write. Streaming STT and TTS and barge-in held latency. Failed bookings handed off with transcript and tool state. The runtime handles 60,000 calls a month, and 78 percent of booking requests completed without staff.',
    'I architected an agentic software factory on Moyai and Temporal. Agents reproduce Jira bugs, verify fixes in gVisor-isolated OpenSandbox pods on Amazon EKS, and open draft PRs with before-and-after test results.',
    'I built thin WebSocket gateways for web and in-app chat that scale independently of LLM inference. Shared Redis sessions let users reconnect to any replica, and Redis Streams keeps browser tabs in sync across replicas.',
    'I designed an MCP server for natural language queries on Redshift. An LLM selects from 237 measures across 66 dbt semantic models. A deterministic compiler applies tenant filters and aggregates before joins to avoid double counting.',
    'I self-hosted Qwen3-ASR-1.7B with vLLM on Kubernetes GPUs, cutting transcription cost per audio minute by 25 percent. On 200 local test clips, p95 latency was 453 milliseconds for Mandarin and 328 milliseconds for Cantonese.',
    'I built an LLM-as-a-judge pipeline that scores multi-turn task completion against tool outputs. I used a human-labeled golden dataset to evaluate voice agents and validate the judge via intent macro-F1 and call outcome accuracy.',
  ],
  kusho: [
    'Before WellnessLiving I was Founding Software Engineer at Kusho, August 2023 to April 2025, in Bengaluru. The work was developer tooling, LLM pipelines, and API tests.',
    'I wrote a compiler that translates Postman, OpenAPI, GraphQL and Protobuf definitions into a common execution graph. One LLM pipeline generates and validates runnable API tests across all four formats.',
    'I built a distributed API test runner for 1,000+ businesses. Redis-backed RQ workers processed LLM requests and ran independent tests in parallel using a directed acyclic graph.',
    'I built a Chrome extension that turns browser sessions into Playwright tests and ranks selectors by stability. It tripled test coverage and cut manual QA by 70 percent.',
  ],
  castler: [
    'The earliest of these is Castler, in Delhi, May 2021 to August 2023. Full stack, on payments. I built UPI and IMPS APIs.',
    'Those APIs processed more than two million transactions worth over fifty crore rupees a month, at sub-200 millisecond API latency. Replacing polling with events and resizing containers cut infrastructure costs by 35 percent.',
    'I prevented duplicate charges on retries with idempotency keys. A retry was not allowed to move the money twice.',
    'I automated reconciliation across gateway responses, bank callbacks and ledger entries to recover payments left pending after timeouts.',
    'I led a zero-downtime migration of 200 gigabytes from MongoDB to MySQL using dual writes and Airflow reconciliation. Queries ran 40 percent faster and infrastructure costs fell 25 percent.',
  ],
};

const LINES = {
  hello:
    'I am Harsh. I can talk through the work. WellnessLiving is the current role, voice AI. Before that, Kusho. Before that, Castler.',
  arc: 'Three roles. Castler was payments, from 2021 to 2023. Kusho was API tooling and LLM pipelines, through April 2025. WellnessLiving is where I am now, as a Senior AI Engineer on voice AI, agentic systems, and distributed systems.',
  skills:
    'The languages are Python, TypeScript, Go, Java, and SQL. The services are Node.js, NestJS, REST, GraphQL, gRPC, and WebSockets. The AI work is LangGraph, MCP, RAG, LiveKit, Whisper fine-tuning, ONNX Runtime, vLLM, and LLM-as-a-judge. Under that, Databricks, Spark, Postgres, MySQL, Mongo, Redshift, dbt, Redis, Kafka, and AWS, Docker, and Kubernetes.',
  place:
    'I am in Bengaluru. WellnessLiving and Kusho are both here. Castler was Delhi.',
  compare:
    'WellnessLiving is the current job, a multi-tenant voice AI system. Kusho was developer tooling, LLM pipelines and API tests. Castler was payments, UPI and IMPS APIs.',
  why: 'The voice work is live customer calls. The system handles 60,000 calls a month and completes 78 percent of booking requests without staff assistance.',
  project:
    'A selected project is Hypomnema, in Python and SQLite. It is local keyword and vector search to find and resume sessions across Cursor, Claude, Codex and Copilot.',
  study:
    'I read computer science at Amity University, in Lucknow. The degree is a Bachelor of Technology, from August 2017 to May 2021.',
  unknown:
    'I can talk about the work, not much else. Ask about WellnessLiving, Kusho, or Castler.',
  thanks: 'Sure. Ask about another role if you want.',
  bye: 'Alright. The same work is written up on the site if you want to read it.',
  pick: 'Ask me about WellnessLiving, Kusho, or Castler.',
  earliest:
    'Castler is as far back as I go here. Delhi, payments, 2021 to 2023.',
  latest: 'WellnessLiving is the current one. I started there in April 2025, on the voice agents.',
};

const CUES: Cue[] = [
  { id: 'why', phrases: ['why voice', 'why this work', 'why do you like', 'why does he like', 'like voice', 'enjoy', 'favourite', 'favorite'], weight: 6, topic: 'wellness', text: LINES.why },
  { id: 'project', phrases: ['hypomnema', 'selected project', 'side project', 'copilot sessions'], weight: 6, topic: 'skills', text: LINES.project },
  { id: 'study', phrases: ['university', 'amity', 'degree', 'bachelor', 'studied', 'study', 'education', 'college'], weight: 6, topic: 'study', text: LINES.study },
  { id: 'whisper', phrases: ['whisper', 'end of turn', 'end-of-turn', 'eot', 'turn detection', 'silero', 'onnx'], weight: 6, topic: 'wellness', beat: 1 },
  { id: 'qwen', phrases: ['qwen', 'asr', 'mandarin', 'cantonese', 'vllm'], weight: 6, topic: 'wellness', beat: 7 },
  { id: 'sockets', phrases: ['websocket', 'websockets', 'web socket', 'redis streams', 'reconnect'], weight: 6, topic: 'wellness', beat: 5 },
  { id: 'factory', phrases: ['software factory', 'moyai', 'temporal', 'opensandbox', 'gvisor', 'jira'], weight: 6, topic: 'wellness', beat: 4 },
  { id: 'mcp', phrases: ['mcp', 'text-to-sql', 'text to sql', 'redshift', 'dbt', '237'], weight: 6, topic: 'wellness', beat: 6 },
  { id: 'judge', phrases: ['llm-as-a-judge', 'judge', 'golden dataset', 'macro-f1', 'evaluation'], weight: 5, topic: 'wellness', beat: 8 },
  { id: 'latency', phrases: ['latency', 'how fast', 'fast', 'speed', 'quick', '1.24', 'false interruption'], weight: 5, topic: 'wellness', beat: 1 },
  { id: 'rag', phrases: ['rag', 'retrieval', 'typed tools', 'barge-in', 'barge in', 'multi-tenant', 'multitenant', 'booking', 'bookings', 'handoff'], weight: 5, topic: 'wellness', beat: 3 },
  { id: 'playwright', phrases: ['playwright', 'chrome extension', 'selector', 'manual qa'], weight: 6, topic: 'kusho', beat: 3 },
  { id: 'businesses', phrases: ['thousand businesses', 'fan-out', 'fan out', 'dag', 'test runner'], weight: 5, topic: 'kusho', beat: 2 },
  { id: 'compiler', phrases: ['compiler', 'execution graph', 'executable graph'], weight: 6, topic: 'kusho', beat: 1 },
  { id: 'specs', phrases: ['openapi', 'swagger', 'graphql', 'protobuf', 'protocol buffer', 'postman', 'four formats', 'test cases'], weight: 5, topic: 'kusho', beat: 1 },
  { id: 'redis', phrases: ['rq', 'redis-backed'], weight: 5, topic: 'kusho', beat: 2 },
  { id: 'migration', phrases: ['migration', 'mongodb', 'mongo', 'airflow', 'dual write', 'dual-write', 'mysql'], weight: 5, topic: 'castler', beat: 4 },
  { id: 'books', phrases: ['ledger', 'callback', 'reconciliation', 'reconcile', 'timeout', 'timeouts', 'pending'], weight: 6, topic: 'castler', beat: 3 },
  { id: 'upi', phrases: ['upi', 'imps', 'idempotency', 'idempotent', 'retry', 'retries', 'double', 'twice', 'duplicate'], weight: 5, topic: 'castler', beat: 2 },
  { id: 'volume', phrases: ['crore', 'two million', 'transactions', 'millisecond', 'how big', 'how much', 'volume', 'scale'], weight: 4, topic: 'castler', beat: 1 },
  { id: 'earliest', phrases: ['first job', 'first role', 'earliest', 'oldest role'], weight: 5, topic: 'castler', text: LINES.earliest },
  { id: 'latest', phrases: ['current role', 'current job', 'latest role', 'these days', 'right now'], weight: 4, topic: 'wellness', text: LINES.latest },
  { id: 'wellness', phrases: ['wellnessliving', 'wellness living', 'wellness', 'velness', 'wellniss', 'welness'], weight: 4, topic: 'wellness', beat: 0 },
  { id: 'kusho', phrases: ['kusho'], weight: 4, topic: 'kusho', beat: 0 },
  { id: 'castler', phrases: ['castler', 'payments', 'payment'], weight: 4, topic: 'castler', beat: 0 },
  { id: 'place', phrases: ['where do you live', 'where are you', 'based', 'location', 'bengaluru', 'bangalore', 'delhi'], weight: 4, topic: 'place' },
  { id: 'skills', phrases: ['skills', 'skill', 'stack', 'languages', 'typescript', 'python', 'kubernetes', 'what do you use'], weight: 3, topic: 'skills' },
  { id: 'arc', phrases: ['career', 'experience', 'background', 'walk me', 'overview', 'your work', 'what do you do', 'tell me about yourself'], weight: 3, topic: 'arc' },
  { id: 'hello', phrases: ['hello', 'hi', 'hey', 'who are you', 'your name', 'introduce yourself'], weight: 2, topic: 'hello' },
];

const SINGLES: Partial<Record<Topic, string>> = {
  hello: LINES.hello,
  arc: LINES.arc,
  skills: LINES.skills,
  place: LINES.place,
};

export function initialMemory(): DialogueMemory {
  return { lastTopic: null, lastKey: null, beats: {} };
}

function normalize(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9+\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasPhrase(query: string, phrase: string) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(query);
}

function hasAny(query: string, phrases: string[]) {
  return phrases.some((phrase) => hasPhrase(query, phrase));
}

function namedJobs(query: string): Job[] {
  const found: { job: Job; at: number }[] = [];
  const markers: [Job, string[]][] = [
    ['wellness', ['wellnessliving', 'wellness living', 'wellness', 'velness', 'wellniss', 'welness']],
    ['kusho', ['kusho']],
    ['castler', ['castler']],
  ];
  for (const [job, phrases] of markers) {
    const at = Math.min(
      ...phrases.map((phrase) => {
        const index = query.indexOf(phrase);
        return index === -1 ? Number.POSITIVE_INFINITY : index;
      })
    );
    if (Number.isFinite(at)) found.push({ job, at });
  }
  return found.sort((a, b) => a.at - b.at).map((item) => item.job);
}

function bestCue(query: string, allow?: (cue: Cue) => boolean): { cue: Cue; score: number } | null {
  let winner: { cue: Cue; score: number } | null = null;
  for (const cue of CUES) {
    if (allow && !allow(cue)) continue;
    let score = 0;
    for (const phrase of cue.phrases) {
      if (hasPhrase(query, phrase)) score += cue.weight;
    }
    if (score > 0 && (!winner || score > winner.score)) winner = { cue, score };
  }
  return winner;
}

function say(text: string, memory: DialogueMemory, topic: Topic | null, key: string): {
  text: string;
  memory: DialogueMemory;
} {
  return {
    text,
    memory: {
      lastTopic: topic,
      lastKey: key,
      beats: memory.beats,
    },
  };
}

function sayJob(topic: Job, beat: number, memory: DialogueMemory) {
  const lines = BEATS[topic];
  let index = beat;
  if (memory.lastKey === `${topic}:${index}`) index += 1;
  if (index >= lines.length) {
    const name = topic === 'wellness' ? 'WellnessLiving' : topic === 'kusho' ? 'Kusho' : 'Castler';
    return say(
      `That is the detail I have on ${name}. Ask about another role if you want.`,
      memory,
      topic,
      `${topic}:end`
    );
  }
  return {
    text: lines[index],
    memory: {
      lastTopic: topic,
      lastKey: `${topic}:${index}`,
      beats: { ...memory.beats, [topic]: index },
    },
  };
}

function previousJob(topic: Topic | null): Job | null {
  if (topic === 'wellness') return 'kusho';
  if (topic === 'kusho') return 'castler';
  return null;
}

function nextJob(topic: Topic | null): Job | null {
  if (topic === 'castler') return 'kusho';
  if (topic === 'kusho') return 'wellness';
  return null;
}

export function reply(input: string, memory: DialogueMemory = initialMemory()) {
  const query = normalize(input);
  if (!query) return say(LINES.pick, memory, memory.lastTopic, 'pick');

  const named = namedJobs(query);
  if (named.length >= 2) return say(LINES.compare, memory, named[0], 'compare');

  const more = hasAny(query, ['tell me more', 'say more', 'go on', 'what else', 'anything else', 'keep going', 'more detail', 'elaborate']);
  const before =
    hasAny(query, ['before that', 'before this', 'previous role', 'previous job', 'prior role', 'what came before', 'earlier role']) ||
    (hasPhrase(query, 'before') && named.length === 1);
  const after =
    hasAny(query, ['after that', 'after this', 'next role', 'what came after']) ||
    (hasPhrase(query, 'after') && named.length === 1);
  const cue =
    named.length === 1
      ? bestCue(query, (item) => item.topic === named[0] && item.id !== named[0])
      : bestCue(query);

  if (before && named.length <= 1) {
    const anchor = named[0] ?? memory.lastTopic;
    if (anchor) {
      const job = previousJob(anchor);
      if (!job) {
        return say(anchor === 'castler' ? LINES.earliest : LINES.pick, memory, anchor, 'before-empty');
      }
      return sayJob(job, 0, memory);
    }
  }

  if (after && named.length <= 1) {
    const anchor = named[0] ?? memory.lastTopic;
    if (anchor) {
      const job = nextJob(anchor);
      if (!job) {
        return say(anchor === 'wellness' ? LINES.latest : LINES.pick, memory, anchor, 'after-empty');
      }
      return sayJob(job, 0, memory);
    }
  }

  const specificCue = Boolean(cue && ((cue.cue.beat ?? 0) > 0 || cue.cue.text));
  if (more && !specificCue) {
    if (cue && JOBS.includes(cue.cue.topic as Job) && cue.cue.topic !== memory.lastTopic) {
      return sayJob(cue.cue.topic as Job, 0, memory);
    }
    if (memory.lastTopic && JOBS.includes(memory.lastTopic as Job)) {
      const topic = memory.lastTopic as Job;
      const beat = (memory.beats[topic] ?? 0) + 1;
      return sayJob(topic, beat, memory);
    }
    if (!cue) return say(LINES.pick, memory, memory.lastTopic, 'pick');
  }

  if (!cue && named.length === 1) return sayJob(named[0], 0, memory);

  if (!cue) {
    if (hasAny(query, ['thank you', 'thanks', 'thank'])) return say(LINES.thanks, memory, memory.lastTopic, 'thanks');
    if (hasAny(query, ['goodbye', 'bye'])) return say(LINES.bye, memory, memory.lastTopic, 'bye');
    return say(LINES.unknown, memory, memory.lastTopic, 'unknown');
  }

  if (cue.cue.text) return say(cue.cue.text, memory, cue.cue.topic, cue.cue.id);
  if (JOBS.includes(cue.cue.topic as Job)) return sayJob(cue.cue.topic as Job, cue.cue.beat ?? 0, memory);

  const line = SINGLES[cue.cue.topic] ?? LINES.unknown;
  return say(line, memory, cue.cue.topic, cue.cue.id);
}
