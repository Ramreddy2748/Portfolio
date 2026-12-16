import { useMemo } from 'react';
import { runEval, PASS_BAR } from '@/lib/eval';
import { knowledgeBase } from '@/data/profile';
import { AgentChat } from './AgentChat';
import { Reveal, SectionHead } from './Reveal';

const PIPELINE = [
  ['Route', 'Keyword intent router picks the likely topic.'],
  ['Retrieve', `BM25 over ${knowledgeBase.length} documents, reranked by intent and title match.`],
  ['Generate', 'Claude answers from the top 3 sources only, citing each sentence.'],
  ['Verify', 'Every [n] must point to a retrieved source, or the answer is rejected.'],
  ['Fall back', 'Weak evidence, API errors or failed checks return the retrieved passage or a refusal.'],
];

export const AgentLab = () => {
  const ev = useMemo(runEval, []);
  const pct = Math.round(ev.accuracy * 1000) / 10;

  return (
    <section id="agent" className="border-y border-border bg-card/30">
      <div className="wide py-20">
        <SectionHead
          eyebrow="Live demo"
          title="An evaluated RAG agent, running on this page"
          sub="Ask it about my work. It retrieves first, generates second, and refuses to answer what it can't cite."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="space-y-6 lg:col-span-2">
            <ol className="space-y-3">
              {PIPELINE.map(([name, what], i) => (
                <li key={name} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/15 font-mono text-xs text-primary">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed">
                    <span className="font-medium">{name}.</span> <span className="text-muted-foreground">{what}</span>
                  </p>
                </li>
              ))}
            </ol>

            <div className="card p-5">
              <div className="flex items-baseline justify-between">
                <p className="eyebrow">Retrieval eval</p>
                <p className="font-mono text-xs text-muted-foreground">bar {PASS_BAR * 100}%</p>
              </div>
              <p className="mt-2 text-3xl font-semibold">
                {ev.passed}/{ev.total} <span className="text-base font-normal text-muted-foreground">· {pct}%</span>
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-gradient-to-r from-primary to-violet" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Hand-written questions, each labeled with the source that should answer it; {ev.declineCases} should be refused.
                This score is computed live in your browser, and the build fails if it drops below the bar.
              </p>
              {ev.failures.length > 0 && (
                <div className="mt-4 border-t border-border pt-3">
                  <p className="mb-2 text-xs font-medium">Known failures</p>
                  <ul className="space-y-1 font-mono text-[11px] text-muted-foreground">
                    {ev.failures.map((f) => (
                      <li key={f.q}>
                        "{f.q}" → {f.got ?? 'declined'} <span className="text-foreground/60">(want {f.expect ?? 'decline'})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="card flex h-[34rem] flex-col overflow-hidden">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">ask-venkata · retrieval → claude → citation check</span>
              </div>
              <AgentChat className="min-h-0 flex-1" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
