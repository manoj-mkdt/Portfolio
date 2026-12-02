import { motion } from 'framer-motion';
import { Award, Cpu, GraduationCap, ShieldCheck } from 'lucide-react';
import { CREDENTIALS, SKILL_GROUPS } from '@/data/portfolio';

function CredentialIcon({ type }: { type: 'award' | 'certification' | 'education' }) {
  switch (type) {
    case 'award':
      return <Award className="h-4 w-4 text-primary" />;
    case 'certification':
      return <ShieldCheck className="h-4 w-4 text-accent" />;
    case 'education':
      return <GraduationCap className="h-4 w-4 text-primary" />;
  }
}

export function SkillsCredentialsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="mb-10">
        <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
          <Cpu className="h-3.5 w-3.5" />
          <span>Technical Stack &amp; Credentials</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Full-stack depth from MS SQL internals to Playwright UI gates.
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="rounded-xl border border-border bg-card/75 p-5"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-border/80 bg-muted/45 px-2.5 py-1 font-mono text-[11px] text-foreground/90 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="rounded-xl border border-primary/30 bg-primary/5 p-5"
        >
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            Testing &amp; Engineering Practice
          </h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              'Code Review',
              'Design Patterns',
              'System Design',
              'Agile / Scrum',
              'SDLC',
              'Multi-Tenant Isolation',
              'Production Support',
            ].map((practice) => (
              <span
                key={practice}
                className="rounded-md border border-primary/30 bg-background/70 px-2.5 py-1 font-mono text-[11px] text-foreground"
              >
                {practice}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {CREDENTIALS.map((cred) => (
          <div
            key={cred.title}
            className="rounded-xl border border-border bg-card/85 p-5 transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-muted/50">
                <CredentialIcon type={cred.type} />
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">{cred.year}</span>
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-foreground">{cred.title}</h3>
            <p className="mt-0.5 font-mono text-xs text-primary">{cred.issuer}</p>
            {cred.detail && (
              <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{cred.detail}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
