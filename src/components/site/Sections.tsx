import { ArrowUpRight, Github, Linkedin, Mail, FileText } from 'lucide-react';
import { experience, moreProjects, skills, education, notes } from '@/data/content';
import { profile } from '@/data/profile';
import { Reveal, SectionHead } from './Reveal';
import { spot } from '@/lib/spotlight';

export const Notes = () => (
  <section id="notes" className="wide py-20">
    <SectionHead eyebrow="Engineering notes" title="What the numbers taught me" />
    <div className="grid gap-5 md:grid-cols-3">
      {notes.map((n, i) => (
        <Reveal key={n.title} delay={i * 0.05} className="h-full">
          <article onMouseMove={spot} className="card spotlight h-full p-6">
            <span className="chip">{n.tag}</span>
            <h3 className="mt-4 text-lg font-semibold leading-snug">{n.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{n.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  </section>
);

export const Experience = () => (
  <section id="experience" className="wide py-20">
    <SectionHead eyebrow="Experience" title="Where I've shipped" />
    <div className="relative ml-2 border-l border-border">
      {experience.map((e, i) => (
        <Reveal key={e.org + e.dates} delay={i * 0.05} className={i < experience.length - 1 ? 'pb-10' : ''}>
          <div className="relative pl-8">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold">
                {e.role} <span className="font-normal text-muted-foreground">· {e.org}</span>
              </h3>
              <span className="font-mono text-xs text-muted-foreground">{e.dates}</span>
            </div>
            <ul className="mt-3 max-w-3xl space-y-1.5 text-muted-foreground leading-relaxed">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="text-primary">–</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export const MoreProjects = () => (
  <section id="more" className="wide py-20">
    <SectionHead eyebrow="More projects" title="Also built" />
    <div className="grid gap-4 sm:grid-cols-2">
      {moreProjects.map((p) => {
        const inner = (
          <>
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">{p.title}</h3>
              {p.code && <ArrowUpRight size={15} className="text-muted-foreground group-hover:text-primary" />}
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.note}</p>
            <p className={`mt-3 font-mono text-[11px] ${p.track === 'ai' ? 'text-primary' : 'text-violet'}`}>
              {p.track === 'ai' ? 'AI Systems' : 'Backend & Data'}
            </p>
          </>
        );
        return p.code ? (
          <a
            key={p.title}
            href={p.code}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={spot}
            className="card spotlight group p-5 transition-colors hover:border-primary/50"
          >
            {inner}
          </a>
        ) : (
          <div key={p.title} onMouseMove={spot} className="card spotlight p-5">
            {inner}
          </div>
        );
      })}
    </div>
    <a
      href={`${profile.github}?tab=repositories`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
    >
      More on GitHub <ArrowUpRight size={14} />
    </a>
  </section>
);

export const SkillsEducation = () => (
  <section id="skills" className="wide py-20">
    <div className="grid gap-12 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <SectionHead eyebrow="Skills" title="Tools I use" />
        <dl className="space-y-4">
          {skills.map(([label, list]) => (
            <div key={label} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4">
              <dt className="font-medium">{label}</dt>
              <dd className="text-muted-foreground">{list}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div id="education" className="lg:col-span-2">
        <SectionHead eyebrow="Education" title="Studies" />
        <div className="space-y-4">
          {education.map((e) => (
            <div key={e.school} className="card p-5">
              <h3 className="font-semibold">{e.school}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{e.degree}</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{e.dates}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'Resume', href: profile.resume, icon: FileText },
];

export const Contact = () => (
  <footer id="contact" className="relative overflow-hidden border-t border-border">
    <div className="hero-bg pointer-events-none absolute inset-0 rotate-180" aria-hidden />
    <div className="wide relative pt-20 pb-28">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
          Hiring for backend, AI or agent roles? <span className="gradient-text">Let's talk.</span>
        </h2>
        <a href={`mailto:${profile.email}`} className="mt-6 inline-block text-lg link">
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          {contactLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/70 px-4 py-2 text-sm hover:border-primary"
            >
              <Icon size={15} /> {label}
            </a>
          ))}
        </div>
      </Reveal>
      <p className="mt-16 text-xs text-muted-foreground">© {new Date().getFullYear()} {profile.name}</p>
    </div>
  </footer>
);
