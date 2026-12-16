import { runAgent } from './agent';

// Retrieval eval for the portfolio agent. Each case names the knowledge chunk that should
// ground the answer, or null when the agent should decline. Runs in the browser (shown live
// on the page) and in `npm run eval`, which fails the build if accuracy drops below the bar.

export interface EvalCase {
  q: string;
  expect: string | null;
}

export const EVAL_SET: EvalCase[] = [
  // Projects
  { q: 'How does your agentic RAG system work?', expect: 'agentic-rag' },
  { q: 'what retrieval do you use for healthcare documents', expect: 'agentic-rag' },
  { q: 'Tell me about the multi-agent debate project', expect: 'debate' },
  { q: 'what was your capstone', expect: 'debate' },
  { q: 'did you use langgraph', expect: 'debate' },
  { q: 'how did you fine tune qwen with lora', expect: 'debate' },
  { q: 'financial risk agents', expect: 'debate' },
  { q: 'fall detection with an llm judge', expect: 'fall' },
  { q: 'how did you reduce false positives in video', expect: 'fall' },
  { q: 'what is streamtide', expect: 'streamtide' },
  { q: 'have you worked with kafka and spark at scale', expect: 'streamtide' },
  { q: 'tell me about grocify', expect: 'grocify' },
  // Experience
  { q: 'What did you build at upGrad?', expect: 'upgrad' },
  { q: 'kubernetes and observability experience', expect: 'upgrad' },
  { q: 'what did you do at darwinbox', expect: 'darwinbox' },
  { q: 'spring boot internship', expect: 'darwinbox' },
  { q: 'have you led a team', expect: 'cloudathon' },
  { q: 'aws kms and aurora migration', expect: 'cloudathon' },
  // Skills and education
  { q: 'What is your agent stack?', expect: 'agent-skills' },
  { q: 'which programming languages do you know', expect: 'languages' },
  { q: 'java', expect: 'languages' },
  { q: 'what is your gpa', expect: 'education' },
  { q: 'why did you choose sjsu', expect: 'education' },
  // Hiring
  { q: 'Why hire you for an agent role?', expect: 'production' },
  { q: 'why i need to hire u', expect: 'production' },
  { q: 'what value do you bring', expect: 'production' },
  { q: 'Are you open to work?', expect: 'contact' },
  { q: 'how do I contact you', expect: 'contact' },
  { q: 'tell me about yourself', expect: 'summary' },
  // Paraphrases (written after the first run, not tuned against)
  { q: 'experience with vector databases', expect: 'agent-skills' },
  { q: 'do you know docker', expect: 'agent-skills' },
  { q: 'where are you based', expect: 'contact' },
  { q: 'what did you study in undergrad', expect: 'education' },
  { q: 'how many companies did the debate system cover', expect: 'debate' },
  { q: 'have you built ci/cd pipelines', expect: 'upgrad' },
  { q: 'computer vision work', expect: 'fall' },
  { q: 'bloom filter', expect: 'streamtide' },
  // Should decline
  { q: 'what is your favorite pizza', expect: null },
  { q: 'what is the weather today', expect: null },
  { q: 'write me a poem about the ocean', expect: null },
];

export const PASS_BAR = 0.9;

export function runEval() {
  const results = EVAL_SET.map((c) => {
    const r = runAgent(c.q);
    const got = r.grounded ? r.citation!.id : null;
    return { ...c, got, pass: got === c.expect };
  });
  const passed = results.filter((r) => r.pass).length;
  return {
    total: results.length,
    passed,
    accuracy: passed / results.length,
    declineCases: results.filter((r) => r.expect === null).length,
    failures: results.filter((r) => !r.pass),
  };
}
