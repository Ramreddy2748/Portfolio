import { knowledgeBase, type KnowledgeChunk, type Source } from '../data/profile';

// A small, fully client-side retrieval agent:
//   route -> retrieve (BM25) -> rerank (intent + title boost) -> answer or refuse.
// Every answer is a pre-written, grounded passage; nothing is generated.

const STOPWORDS = new Set(
  'a an the is are was were be been do does did you your yours u ur i me my we our of to in on at for with and or how what which who whom when where can could would should tell about this that it its as from by have has had any some please give show use used using work worked'.split(
    ' ',
  ),
);

const stem = (t: string) => (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') ? t.slice(0, -1) : t);

export const tokenize = (s: string) =>
  s
    .toLowerCase()
    .replace(/multi-agent/g, 'multiagent multi agent')
    .split(/[^a-z0-9+&#]+/)
    .filter((t) => t && !STOPWORDS.has(t))
    .map(stem);

const INTENTS: Record<Source, string[]> = {
  project: ['project', 'rag', 'agent', 'agentic', 'debate', 'system', 'built', 'build', 'pipeline', 'judge'],
  experience: ['work', 'job', 'upgrad', 'darwinbox', 'intern', 'internship', 'experience', 'company', 'production'],
  skills: ['skill', 'stack', 'tech', 'language', 'tool', 'framework', 'know'],
  education: ['degree', 'gpa', 'university', 'school', 'education', 'study', 'master', 'sjsu', 'san', 'jose', 'state', 'graduate'],
  contact: ['hire', 'contact', 'email', 'open', 'available', 'availability', 'reach', 'opportunity'],
  resume: ['who', 'about', 'yourself', 'summary', 'background', 'lead', 'leadership', 'hackathon', 'why', 'need', 'fit', 'strength', 'value', 'bring'],
};

// Precompute BM25 statistics once.
const docs = knowledgeBase.map((c) => tokenize(`${c.title} ${c.text}`));
const avgLen = docs.reduce((n, d) => n + d.length, 0) / docs.length;
const df = new Map<string, number>();
docs.forEach((d) => new Set(d).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));
const idf = (t: string) => {
  const n = df.get(t) ?? 0;
  return Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
};

const bm25 = (q: string[], d: string[], k1 = 1.4, b = 0.75) =>
  q.reduce((score, t) => {
    const tf = d.filter((x) => x === t).length;
    if (!tf) return score;
    return score + idf(t) * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * d.length) / avgLen)));
  }, 0);

export interface Candidate {
  chunk: KnowledgeChunk;
  score: number;
}

export interface AgentRun {
  query: string;
  intent: Source | 'general';
  retrieved: Candidate[];
  reranked: Candidate[];
  grounded: boolean;
  answer: string;
  citation?: KnowledgeChunk;
  latencyMs: number;
}

const GREETING = /^(hi|hello|hey|yo|hola|good (morning|afternoon|evening))\b/i;
const MIN_SCORE = 2.2;
export const REFUSAL =
  "I couldn't find that in Venkata's knowledge base, so I won't guess. Try asking about his RAG or multi-agent projects, his upGrad experience, his skills, or how to contact him.";

export function runAgent(query: string): AgentRun {
  const t0 = performance.now();
  const q = tokenize(query);

  // 1. Route
  let intent: AgentRun['intent'] = 'general';
  let best = 0;
  (Object.keys(INTENTS) as Source[]).forEach((src) => {
    const hits = q.filter((t) => INTENTS[src].includes(t)).length;
    if (hits > best) {
      best = hits;
      intent = src;
    }
  });

  // 2. Retrieve
  const retrieved = knowledgeBase
    .map((chunk, i) => ({ chunk, score: bm25(q, docs[i]) }))
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  // 3. Rerank: boost chunks whose source matches the routed intent or whose title matches the query.
  const reranked = retrieved
    .map(({ chunk, score }) => {
      const titleHits = tokenize(chunk.title).filter((t) => q.includes(t)).length;
      const boost = (chunk.source === intent ? 1.25 : 1) * (1 + 0.15 * titleHits);
      return { chunk, score: score * boost };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // 4. Answer, or refuse when the evidence is too weak.
  const top = reranked[0];
  // Short queries can't accumulate much score, so the bar scales with query length.
  const threshold = Math.min(MIN_SCORE, 1.2 * Math.max(q.length, 1));
  let answer: string;
  let grounded = false;
  if (GREETING.test(query.trim()) && (!top || top.score < threshold)) {
    answer =
      "Hi! I'm Venkata's portfolio agent. Ask me about his agent projects, his production experience, his stack, or whether he's open to work.";
  } else if (!top || top.score < threshold) {
    answer = REFUSAL;
  } else {
    answer = top.chunk.answer;
    grounded = true;
  }

  return {
    query,
    intent,
    retrieved,
    reranked,
    grounded,
    answer,
    citation: grounded ? top.chunk : undefined,
    latencyMs: performance.now() - t0,
  };
}
