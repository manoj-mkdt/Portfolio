import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Compass } from 'lucide-react';
import { ENGINEERING_PRINCIPLES, EXPERIENCE } from '@/data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-y border-border/80 bg-muted/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Career Trajectory</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            4.5 years shipping multi-tenant US healthcare platforms.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {EXPERIENCE.company}
                </h3>
                <p className="mt-1 font-mono text-xs text-primary">{EXPERIENCE.platform}</p>
              </div>
              <div className="text-left sm:text-right">
                <span className="inline-block rounded-md border border-primary/35 bg-primary/10 px-2.5 py-1 font-mono text-xs font-medium text-primary">
                  {EXPERIENCE.period}
                </span>
                <div className="mt-1 font-mono text-xs text-muted-foreground">
                  {EXPERIENCE.location}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Role Progression
              </div>
              <div className="relative space-y-4 border-l-2 border-primary/35 pl-5">
                {EXPERIENCE.progression.map((step, idx) => (
                  <div key={step.title} className="relative">
                    <span
                      className={
                        idx === 0
                          ? 'absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-primary'
                          : 'absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-muted-foreground/60'
                      }
                    />
                    <div className="text-sm font-semibold text-foreground">{step.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {step.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 space-y-3 border-t border-border pt-6">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Platform Impact
              </div>
              {EXPERIENCE.highlights.map((bullet) => (
                <div key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {EXPERIENCE.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div>
              <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Compass className="h-4 w-4" />
                <span>How I Architect Systems</span>
              </div>

              <div className="space-y-6">
                {ENGINEERING_PRINCIPLES.map((item) => (
                  <div key={item.number} className="border-b border-border/70 pb-5 last:border-b-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold text-primary">{item.number}</span>
                      <h4 className="font-display text-base font-semibold text-foreground">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-2 pl-7 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
