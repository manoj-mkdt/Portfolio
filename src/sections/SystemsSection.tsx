import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Layers, Server } from 'lucide-react';
import {
  QualityOpsPreview,
  ScratchpadPreview,
  StabilityPreview,
} from '@/components/ProjectPreviews';
import { Badge } from '@/components/ui/badge';
import { PRODUCTION_CASE_STUDIES, UNIVERSITY_ARCHIVE } from '@/data/portfolio';
import type { ProjectEra } from '@/types/portfolio';
import { cn } from '@/lib/utils';

type FilterValue = 'all' | ProjectEra;

const FILTER_OPTIONS: { value: FilterValue; label: string; hint: string }[] = [
  { value: 'all', label: 'All Timeline', hint: '2020 – Present' },
  { value: 'production', label: 'Production Systems', hint: '2022 – Present' },
  { value: 'university', label: 'College Archive', hint: '2020 – 2022' },
];

function renderPreview(type: 'qualityops' | 'stability' | 'scratchpad') {
  switch (type) {
    case 'qualityops':
      return <QualityOpsPreview />;
    case 'stability':
      return <StabilityPreview />;
    case 'scratchpad':
      return <ScratchpadPreview />;
  }
}

export function SystemsSection() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const showProduction = filter === 'all' || filter === 'production';
  const showUniversity = filter === 'all' || filter === 'university';

  return (
    <section id="systems" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
            <Layers className="h-3.5 w-3.5" />
            <span>Systems &amp; Timeline</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Engineered for scale, compliance &amp; zero guesswork.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Filter by timeline era to explore production healthcare automation built at Garage
            Solutions or earlier academic projects from GITAM University.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-border bg-card p-1.5"
          role="tablist"
          aria-label="Filter projects by timeline era"
        >
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={filter === opt.value}
              onClick={() => setFilter(opt.value)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-left transition-all',
                filter === opt.value
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <div className="text-xs font-semibold">{opt.label}</div>
              <div
                className={cn(
                  'font-mono text-[10px]',
                  filter === opt.value ? 'text-primary-foreground/85' : 'text-muted-foreground',
                )}
              >
                {opt.hint}
              </div>
            </button>
          ))}
        </div>
      </div>

      {showProduction && (
        <div className="mt-10 space-y-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <Server className="h-3.5 w-3.5 text-primary" />
            <span>2022 – Present · Production Healthcare Systems (Garage Solutions)</span>
          </div>

          <div className="space-y-8">
            {PRODUCTION_CASE_STUDIES.map((study, index) => (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="grid gap-8 rounded-2xl border border-border bg-card/65 p-5 transition-colors hover:border-primary/40 sm:p-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs">
                    <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary">
                      {study.yearRange}
                    </Badge>
                    <span className="text-muted-foreground">{study.role}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                    {study.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-accent">{study.subtitle}</p>

                  <div className="mt-5 space-y-3 text-sm leading-relaxed">
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Problem:{' '}
                      </span>
                      <span className="text-muted-foreground">{study.problem}</span>
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                        Built:{' '}
                      </span>
                      <span className="text-foreground/90">{study.architecture}</span>
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                        Result:{' '}
                      </span>
                      <span className="text-foreground">{study.impact}</span>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-border/80 bg-muted/35 p-3">
                    {study.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono text-sm font-bold text-primary sm:text-base">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-muted-foreground">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-background/75 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>{renderPreview(study.previewType)}</div>
              </motion.article>
            ))}
          </div>
        </div>
      )}

      {showUniversity && (
        <div className={cn('space-y-6', showProduction ? 'mt-16 border-t border-border pt-12' : 'mt-10')}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <GraduationCap className="h-4 w-4 text-accent" />
              <span>2020 – 2022 · University Projects Archive (GITAM University)</span>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              Built during B.Tech CSE
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {UNIVERSITY_ARCHIVE.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-border/90 bg-card/55 p-5 transition-colors hover:border-accent/50"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded border border-accent/35 bg-accent/10 px-2 py-0.5 text-accent">
                      <Calendar className="h-3 w-3" />
                      College · {item.year}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground">{item.context}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-border/70">
                  <div className="mb-2 font-mono text-[11px] text-primary">{item.highlight}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-muted/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
