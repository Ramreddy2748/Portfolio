import { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { caseStudies, type CaseStudy, type Track } from '@/data/content';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Reveal, SectionHead } from './Reveal';
import { Flow } from './Flow';
import { spot } from '@/lib/spotlight';

const TABS: { id: 'all' | Track; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI Systems' },
  { id: 'backend', label: 'Backend & Data' },
];

const trackStyle = (t: Track) => (t === 'ai' ? 'text-primary' : 'text-violet');

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h4 className="eyebrow mb-3">{title}</h4>
    {children}
  </div>
);

const Detail = ({ cs }: { cs: CaseStudy }) => {
  const [shot, setShot] = useState(0);
  return (
    <div className="space-y-8 text-sm">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cs.metrics.map((m) => (
          <div key={m.label} className="card p-3">
            <p className={`text-xl font-semibold ${trackStyle(cs.track)}`}>{m.value}</p>
            <p className="text-xs text-muted-foreground">{m.label}</p>
          </div>
        ))}
      </div>

      <Block title="Problem">
        <p className="text-muted-foreground leading-relaxed">{cs.problem}</p>
      </Block>

      <Block title="Architecture">
        <Flow steps={cs.architecture} track={cs.track} />
      </Block>

      {cs.shots && (
        <div>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {cs.shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setShot(i)}
                className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                  i === shot ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <a href={cs.shots[shot].src} target="_blank" rel="noopener noreferrer">
            <img src={cs.shots[shot].src} alt={cs.shots[shot].label} className="w-full rounded-lg border border-border bg-white" />
          </a>
        </div>
      )}

      <Block title="Tradeoffs">
        <ul className="space-y-3">
          {cs.tradeoffs.map(([choice, why]) => (
            <li key={choice}>
              <p className="font-medium">{choice}</p>
              <p className="text-muted-foreground leading-relaxed">{why}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="How it's measured">
        <ul className="space-y-2 text-muted-foreground leading-relaxed">
          {cs.evaluation.map((e) => (
            <li key={e} className="flex gap-2">
              <span className="text-primary">–</span>
              <span>{e}</span>
            </li>
          ))}
        </ul>
      </Block>

      {cs.role && (
        <Block title="What I built">
          <ul className="space-y-1.5 text-foreground/90">
            {cs.role.map((r) => (
              <li key={r} className="flex gap-2">
                <span className="text-primary">–</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Block>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <div className="flex flex-wrap gap-1.5">
          {cs.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
        {cs.code && (
          <a
            href={cs.code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            View code <ArrowUpRight size={14} />
          </a>
        )}
      </div>
      {cs.footnote && <p className="text-xs text-muted-foreground">{cs.footnote}</p>}
    </div>
  );
};

const Card = ({ cs, onOpen, featured }: { cs: CaseStudy; onOpen: () => void; featured: boolean }) => (
  <article
    onMouseMove={spot}
    className={`card spotlight group flex h-full flex-col overflow-hidden transition-colors hover:border-primary/50 ${featured ? 'lg:flex-row' : ''}`}
  >
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open ${cs.title} case study`}
      className={`relative block w-full min-w-0 shrink-0 overflow-hidden border-b border-border bg-background/40 ${
        featured ? 'h-56 lg:h-auto lg:w-1/2 lg:border-b-0 lg:border-r' : 'h-48'
      }`}
    >
      {cs.shots ? (
        <img
          src={cs.shots[0].src}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full flex-col justify-center px-5 py-4">
          <Flow steps={cs.architecture} track={cs.track} compact />
        </div>
      )}
    </button>

    <div className="flex flex-1 flex-col p-6">
      <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${trackStyle(cs.track)}`}>{cs.kicker}</p>
      <h3 className="mt-2 text-xl font-semibold leading-snug">{cs.title}</h3>
      <p className="mt-2 text-muted-foreground leading-relaxed">{cs.oneLiner}</p>

      <dl className={`mt-5 grid grid-cols-2 gap-x-4 gap-y-3 ${featured ? 'sm:grid-cols-4' : ''}`}>
        {cs.metrics.slice(0, 4).map((m) => (
          <div key={m.label}>
            <dt className="text-lg font-semibold">{m.value}</dt>
            <dd className="text-[11px] leading-tight text-muted-foreground">{m.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
        >
          Read case study <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </button>
        {cs.code && (
          <a
            href={cs.code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
          >
            Code <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </div>
  </article>
);

export const CaseStudies = () => {
  const [tab, setTab] = useState<'all' | Track>('all');
  const [open, setOpen] = useState<CaseStudy | null>(null);
  const shown = caseStudies.filter((c) => tab === 'all' || c.track === tab);

  return (
    <section id="work" className="wide py-20">
      <SectionHead
        eyebrow="Case studies"
        title="Systems I've built and measured"
        sub="Each one covers the problem, the architecture, the tradeoffs and how it was evaluated."
      />

      <div role="tablist" className="mb-8 inline-flex rounded-lg border border-border bg-card p-1 text-sm">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-md px-3.5 py-1.5 transition-colors ${
              tab === t.id ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={`grid gap-5 ${tab === 'all' ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
        {shown.map((cs, i) => (
          <Reveal key={cs.id} delay={i * 0.05} className={cs.shots && tab === 'all' ? 'h-full min-w-0 lg:col-span-3' : 'h-full min-w-0'}>
            <Card cs={cs} onOpen={() => setOpen(cs)} featured={Boolean(cs.shots) && tab === 'all'} />
          </Reveal>
        ))}
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-border bg-background p-6 sm:p-8">
          {open && (
            <>
              <div className="pr-6">
                <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${trackStyle(open.track)}`}>{open.kicker}</p>
                <DialogTitle className="mt-2 text-2xl leading-tight">{open.title}</DialogTitle>
                <DialogDescription className="mt-2 text-base leading-relaxed">{open.oneLiner}</DialogDescription>
              </div>
              <Detail cs={open} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
