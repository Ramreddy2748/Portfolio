import { useState } from 'react';
import { ArrowRight, ClipboardList, Lock } from 'lucide-react';
import { matchJob, MAX_JD_LENGTH, SAMPLE_JD, type Match, type MatchResult, type Strength } from '@/lib/match';
import { Reveal, SectionHead } from './Reveal';

const GROUPS: { strength: Strength; title: string; dot: string }[] = [
  { strength: 'production', title: 'Shipped in production', dot: 'bg-primary' },
  { strength: 'project', title: 'Built in projects', dot: 'bg-violet' },
  { strength: 'skill', title: 'Listed skill', dot: 'bg-muted-foreground' },
];

const Row = ({ m }: { m: Match }) => (
  <li className="grid gap-1 py-2.5 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-4">
    <span className="font-medium">{m.label}</span>
    <span className="text-muted-foreground">{m.evidence}</span>
    <a href={m.anchor} className="font-mono text-[11px] text-primary hover:underline">
      {m.source} →
    </a>
  </li>
);

const Results = ({ r }: { r: MatchResult }) => {
  const total = r.matches.length + r.gaps.length;
  if (!total) {
    return (
      <p className="text-sm text-muted-foreground">
        I couldn't find any skills or tools in that text. Paste the requirements section of the posting and try again.
      </p>
    );
  }
  const pct = Math.round(r.coverage * 100);
  return (
    <div className="space-y-6 text-sm">
      <div>
        <div className="flex items-baseline gap-3">
          <p className="text-4xl font-semibold tracking-tight">{pct}%</p>
          <p className="text-muted-foreground">
            {r.matches.length} of {total} skills in this posting backed by evidence
          </p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-violet transition-[width] duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {GROUPS.map((g) => {
        const items = r.matches.filter((m) => m.strength === g.strength);
        if (!items.length) return null;
        return (
          <div key={g.strength}>
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <span className={`h-2 w-2 rounded-full ${g.dot}`} /> {g.title} · {items.length}
            </p>
            <ul className="mt-1 divide-y divide-border">
              {items.map((m) => (
                <Row key={m.label} m={m} />
              ))}
            </ul>
          </div>
        );
      })}

      {r.gaps.length > 0 && (
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Not in my portfolio yet · {r.gaps.length}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {r.gaps.map((g) => (
              <span key={g} className="rounded-md border border-dashed border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                {g}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Listed so you don't have to guess. I'd be learning these on the job.</p>
        </div>
      )}
    </div>
  );
};

export const JobMatch = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<MatchResult | null>(null);

  const run = (jd: string) => {
    setText(jd);
    setResult(jd.trim() ? matchJob(jd) : null);
  };

  return (
    <section id="match" className="wide py-20">
      <SectionHead
        eyebrow="Fit check"
        title="Paste a job description, see the evidence"
        sub="Each requirement is matched to where I've actually used it, with a link to the proof. What I haven't done is shown as a gap, not hidden."
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <form
            className="card flex h-full flex-col p-4"
            onSubmit={(e) => {
              e.preventDefault();
              run(text);
            }}
          >
            <label htmlFor="jd" className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
              <ClipboardList size={14} /> Job description
            </label>
            <textarea
              id="jd"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={MAX_JD_LENGTH}
              placeholder="Paste the role's requirements here…"
              className="min-h-[16rem] flex-1 resize-none rounded-md border border-border bg-background/60 p-3 font-mono text-xs leading-relaxed outline-none placeholder:text-muted-foreground focus:border-primary/60"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="submit"
                disabled={!text.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40"
              >
                Check fit <ArrowRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => run(SAMPLE_JD)}
                className="rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground"
              >
                Try a sample
              </button>
              {text && (
                <button
                  type="button"
                  onClick={() => run('')}
                  className="px-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Lock size={11} /> Runs in your browser. The text isn't sent or stored anywhere.
            </p>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="card h-full p-6" aria-live="polite">
            {result ? (
              <Results r={result} />
            ) : (
              <div className="flex h-full min-h-[16rem] flex-col items-center justify-center text-center text-sm text-muted-foreground">
                <p className="max-w-sm">
                  Results show up here, sorted into what I've shipped in production, what I've built in projects, and what's
                  missing.
                </p>
                <button type="button" onClick={() => run(SAMPLE_JD)} className="mt-4 text-primary hover:underline">
                  See it with a sample posting
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
