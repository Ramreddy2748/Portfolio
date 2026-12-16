import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { runAgent, type AgentRun } from '@/lib/agent';
import { splitCitations, type AskResponse, type Citation } from '@/lib/cite';
import { knowledgeBase, suggestedQuestions } from '@/data/profile';

interface Hit {
  id: string;
  title: string;
  score: number;
}

interface Turn {
  query: string;
  pending: boolean;
  result: AskResponse;
  hits: Hit[];
}

// Local retrieval answer: instant, and the fallback whenever the API is unavailable.
const localAnswer = (r: AgentRun): AskResponse => {
  return {
    mode: 'retrieval',
    answer: r.answer,
    citations: r.citation ? [{ n: 1, id: r.citation.id, title: r.citation.title, anchor: r.citation.anchor }] : [],
    intent: r.intent,
    retrieved: r.retrieved.length,
    latencyMs: Math.round(r.latencyMs * 10) / 10,
  };
};

const traceLine = (t: Turn) => {
  const r = t.result;
  const base = `route: ${r.intent} · retrieved ${r.retrieved} of ${knowledgeBase.length}`;
  if (t.pending) return `${base} · generating…`;
  if (!r.citations.length) return `${base} · not enough evidence, declined`;
  return r.mode === 'llm'
    ? `${base} · generated + ${r.citations.length} citation${r.citations.length > 1 ? 's' : ''} verified · ${r.latencyMs} ms`
    : `${base} · retrieved passage · ${r.latencyMs} ms`;
};

// What the retriever saw: the top reranked sources, their scores, and which ones were cited.
const Retrieval = ({ hits, cited }: { hits: Hit[]; cited: Set<string> }) => {
  if (!hits.length) return null;
  const max = Math.max(...hits.map((h) => h.score));
  return (
    <details className="group/why text-xs">
      <summary className="cursor-pointer list-none font-mono [&::-webkit-details-marker]:hidden text-[11px] text-muted-foreground hover:text-foreground">
        <span className="inline-block transition-transform group-open/why:rotate-90">›</span> how I found this
      </summary>
      <ul className="mt-2 space-y-1.5 rounded-md border border-border bg-background/50 p-2.5">
        {hits.map((h) => (
          <li key={h.id} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1">
            <span className={`truncate ${cited.has(h.id) ? 'text-foreground' : 'text-muted-foreground'}`}>
              {h.title}
              {cited.has(h.id) && <span className="ml-1.5 font-mono text-[10px] text-primary">cited</span>}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{h.score.toFixed(2)}</span>
            <span className="col-span-2 h-1 overflow-hidden rounded-full bg-secondary">
              <span
                className={`block h-full rounded-full ${cited.has(h.id) ? 'bg-gradient-to-r from-primary to-violet' : 'bg-muted-foreground/40'}`}
                style={{ width: `${(h.score / max) * 100}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-[10px] text-muted-foreground">BM25 score after intent and title reranking.</p>
    </details>
  );
};

const Answer = ({ result, onNavigate }: { result: AskResponse; onNavigate?: () => void }) => {
  const byN = new Map<number, Citation>(result.citations.map((c) => [c.n, c]));
  return (
    <>
      <p className="text-muted-foreground leading-relaxed">
        {result.mode === 'llm'
          ? splitCitations(result.answer).map((part, i) => {
              if (typeof part === 'string') return <span key={i}>{part}</span>;
              const c = byN.get(part);
              return c ? (
                <a
                  key={i}
                  href={c.anchor}
                  onClick={onNavigate}
                  title={c.title}
                  className="mx-0.5 align-super font-mono text-[10px] text-primary hover:underline"
                >
                  [{part}]
                </a>
              ) : null;
            })
          : result.answer}
      </p>
      {result.citations.length > 0 && (
        <ol className="space-y-0.5 text-xs text-muted-foreground">
          {result.citations.map((c) => (
            <li key={c.n}>
              <a href={c.anchor} onClick={onNavigate} className="hover:text-primary">
                <span className="font-mono text-primary">[{c.n}]</span> {c.title}
              </a>
            </li>
          ))}
        </ol>
      )}
    </>
  );
};

export const AgentChat = ({ onNavigate, className = '' }: { onNavigate?: () => void; className?: string }) => {
  const [input, setInput] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const busy = turns.some((t) => t.pending);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns]);

  const ask = async (q: string) => {
    const query = q.trim();
    if (!query || busy) return;
    setInput('');

    const run = runAgent(query);
    const local = localAnswer(run);
    const hits = run.reranked.map((c) => ({ id: c.chunk.id, title: c.chunk.title, score: c.score }));
    // Nothing to ground on: answer locally, no model call.
    if (!local.citations.length) {
      setTurns((prev) => [...prev, { query, pending: false, result: local, hits }]);
      return;
    }

    setTurns((prev) => [...prev, { query, pending: true, result: local, hits }]);
    let result = local;
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: query }),
      });
      if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
        result = (await res.json()) as AskResponse;
      }
    } catch {
      // Offline or no API deployed (e.g. local dev): keep the retrieved passage.
    }
    setTurns((prev) => prev.map((t, i) => (i === prev.length - 1 ? { ...t, pending: false, result } : t)));
  };

  return (
    <div className={`flex flex-col ${className}`}>
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-4 space-y-5 text-sm" aria-live="polite">
        {turns.length === 0 && (
          <div>
            <p className="mb-3 text-xs text-muted-foreground">Try a question:</p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-left text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {turns.map((t, i) => (
          <div key={i} className="space-y-1.5">
            <p className="font-medium">{t.query}</p>
            <p className="font-mono text-[11px] text-primary">{traceLine(t)}</p>
            {t.pending ? (
              <div className="space-y-1.5 py-1" aria-label="Generating answer">
                <div className="h-2.5 w-full animate-pulse rounded bg-secondary" />
                <div className="h-2.5 w-4/5 animate-pulse rounded bg-secondary" />
              </div>
            ) : (
              <>
                <Answer result={t.result} onNavigate={onNavigate} />
                <Retrieval hits={t.hits} cited={new Set(t.result.citations.map((c) => c.id))} />
              </>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2 border-t border-border px-3 py-2.5"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about my work…"
          aria-label="Question"
          maxLength={300}
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          aria-label="Send"
          disabled={!input.trim() || busy}
          className="rounded-md bg-primary p-1.5 text-primary-foreground disabled:opacity-40"
        >
          <ArrowUp size={14} />
        </button>
      </form>
    </div>
  );
};
