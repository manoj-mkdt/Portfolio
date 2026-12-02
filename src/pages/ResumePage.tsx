import { Linkedin, Mail, MapPin } from 'lucide-react';
import {
  CREDENTIALS,
  EXPERIENCE,
  PRODUCTION_CASE_STUDIES,
  PROFILE,
  SKILL_GROUPS,
} from '@/data/portfolio';

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="no-print mb-6 rounded-xl border border-border bg-card p-4">
        <h1 className="font-display text-lg font-bold text-foreground">
          Interactive Resume · {PROFILE.name}
        </h1>
        <p className="font-mono text-xs text-muted-foreground">
          ATS-structured summary
        </p>
      </div>

      <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10 print:border-0 print:p-0 print:shadow-none">
        <header className="border-b border-border pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            {PROFILE.name}
          </h2>
          <p className="mt-1 font-mono text-sm font-medium text-primary">{PROFILE.title}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {PROFILE.location}
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5 text-primary" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Linkedin className="h-3.5 w-3.5 text-primary" />
              linkedin.com/in/manoj-mkd
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
            Professional Summary
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground/90">
            Senior Software Engineer with 4.5 years of experience building multi-tenant healthcare
            applications in C#, ASP.NET, and SQL Server, with Python/Django and Playwright for
            automation. Recognized as Garage ‘Out-of-the-Box-Thinker’ for independently architecting
            QualityOps Hub, cutting a 5-day manual HEDIS/eCQM process to a single 8–9 hour automated
            run across 10 client tenants, saving an estimated 3 to 4 FTE.
          </p>
        </section>

        <section className="mt-7">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
            Experience
          </h3>
          <div className="mt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h4 className="font-display text-base font-bold text-foreground">
                  {EXPERIENCE.company}
                </h4>
                <p className="font-mono text-xs text-muted-foreground">{EXPERIENCE.platform}</p>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {EXPERIENCE.period} · {EXPERIENCE.location}
              </span>
            </div>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/90">
              {EXPERIENCE.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-7">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
            Key Production Systems
          </h3>
          <div className="mt-3 space-y-5">
            {PRODUCTION_CASE_STUDIES.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-foreground">
                    {proj.title}
                  </h4>
                  <span className="font-mono text-xs text-muted-foreground">{proj.role}</span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-primary">
                  {proj.stack.join(' · ')}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                  {proj.architecture} {proj.impact}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
            Technical Skills
          </h3>
          <div className="mt-3 space-y-2 text-sm">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="leading-relaxed">
                <span className="font-semibold text-foreground">{group.category}: </span>
                <span className="text-muted-foreground">{group.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
            Certifications, Awards &amp; Education
          </h3>
          <div className="mt-3 space-y-2.5 text-sm">
            {CREDENTIALS.map((cred) => (
              <div key={cred.title} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-semibold text-foreground">{cred.title}</span>
                  <span className="text-muted-foreground"> — {cred.issuer}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">{cred.year}</span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
