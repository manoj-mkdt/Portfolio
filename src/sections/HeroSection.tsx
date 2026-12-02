import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Award,
  Check,
  Copy,
  Linkedin,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { IMPACT_METRICS, PROFILE } from '@/data/portfolio';

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    toast.success('Email copied to clipboard', { description: PROFILE.email });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/80 bg-control-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,hsl(var(--accent)/0.10),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                {PROFILE.title} · {PROFILE.experienceYears}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1 font-mono text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PROFILE.headlineLead}{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {PROFILE.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="gap-2 font-medium">
                <a href="#systems">
                  <span>Explore Systems</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="lg"
                onClick={handleCopyEmail}
                className="gap-2 font-mono text-xs sm:text-sm"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-primary" />
                ) : (
                  <Copy className="h-4 w-4 text-muted-foreground" />
                )}
                <span>{PROFILE.email}</span>
              </Button>

              <Button asChild variant="ghost" size="icon" aria-label="LinkedIn profile">
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[300px] lg:ml-auto lg:mr-0"
          >
            <div className="relative rounded-2xl border border-border bg-card/90 p-3 shadow-lg">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl border border-border/70 bg-muted">
                <img
                  src={PROFILE.photoPath}
                  alt="Manoj Kumar D — Senior Software Engineer"
                  className="h-full w-full object-cover object-[35%_18%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-3">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold text-foreground">{PROFILE.domain}</span>
                    <span className="inline-flex items-center gap-1 text-primary">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      HIPAA 2026
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-lg border border-border/80 bg-muted/40 px-3 py-2">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-xs font-medium text-foreground">
                    “Out-of-the-Box-Thinker”
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">Garage</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border/90 bg-card/85 p-4 backdrop-blur-sm transition-colors hover:border-primary/45"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-primary tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-foreground">{metric.label}</div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{metric.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
