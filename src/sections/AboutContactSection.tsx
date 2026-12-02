import { type FormEvent, useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import {
  Check,
  Copy,
  FileText,
  Linkedin,
  Mail,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PROFILE } from '@/data/portfolio';

export function AboutContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    'bot-field': '',
  });

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    toast.success('Email copied to clipboard', { description: PROFILE.email });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        name: formState.name,
        email: formState.email,
        subject: formState.subject,
        message: formState.message,
        'bot-field': formState['bot-field'],
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });

      if (res.ok) {
        setSubmitted(true);
        setFormState({ name: '', email: '', subject: '', message: '', 'bot-field': '' });
        toast.success('Message sent!', {
          description: 'Thanks for reaching out—I will get back to you shortly.',
        });
      } else {
        throw new Error('Form endpoint unavailable');
      }
    } catch {
      toast.info('Direct email ready', {
        description: `Netlify Forms activates on deployment. You can reach me directly at ${PROFILE.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="about" className="border-t border-border/80 bg-muted/25 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                <User className="h-3.5 w-3.5" />
                <span>Beyond Production Systems</span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Built on curiosity, community tools &amp; campus energy.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {PROFILE.aboutStory}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-3 py-1.5 text-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  Science Fests &amp; Brainstorming
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-3 py-1.5 text-foreground">
                  GUSAC Campus Portal Builder
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-3 py-1.5 text-foreground">
                  Bangalore, India
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-border/80 bg-muted/35 p-5">
              <div className="font-mono text-xs uppercase tracking-wider text-primary">
                Current Focus
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                Scaling multi-tenant healthcare platforms, automating compliance-critical workflows
                with Python/Django &amp; C# .NET, and raising release confidence with Playwright.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm" className="gap-1.5">
                  <Link to="/resume">
                    <FileText className="h-3.5 w-3.5 text-primary" />
                    <span>Interactive Resume</span>
                  </Link>
                </Button>
                <Button asChild size="sm" className="gap-1.5">
                  <a href="#contact">
                    <Mail className="h-3.5 w-3.5" />
                    <span>Start a Conversation</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <Mail className="h-3.5 w-3.5" />
              <span>Get in Touch</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Let’s build reliable systems together.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Whether you’re hiring for a senior backend, full-stack (.NET / Python), or automation
              engineering role—or want to talk system architecture—feel free to send a note or reach
              out directly.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate font-mono text-sm font-medium text-foreground hover:text-primary"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="shrink-0 gap-1.5 font-mono text-xs"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/50"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    LinkedIn
                  </div>
                  <div className="font-mono text-sm font-medium text-foreground">
                    linkedin.com/in/manoj-mkd
                  </div>
                </div>
                <Linkedin className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  Message Received
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Thanks for reaching out! I’ll respond to your email as soon as possible.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-5"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don’t fill this out:
                    <input
                      name="bot-field"
                      value={formState['bot-field']}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, 'bot-field': e.target.value }))
                      }
                    />
                  </label>
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-muted-foreground"
                    >
                      Your Name
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      required
                      placeholder="Alex Rivera"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-muted-foreground"
                    >
                      Your Email
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs text-muted-foreground"
                  >
                    Subject
                  </label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    required
                    placeholder="Senior Software Engineer Opportunity / Architecture Chat"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, subject: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-muted-foreground"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about the role, team, or problem you're solving..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                  />
                </div>

                <Button type="submit" disabled={submitting} className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
