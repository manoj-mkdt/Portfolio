import { Route, Routes } from 'react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { Navbar } from '@/components/Navbar';
import { ScrollToTop } from '@/components/ScrollToTop';
import { PROFILE } from '@/data/portfolio';
import Home from '@/pages/Home';
import ResumePage from '@/pages/ResumePage';

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<ResumePage />} />
        </Routes>

        <footer className="no-print border-t border-border/80 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 font-mono text-xs text-muted-foreground sm:flex-row sm:px-6">
            <span>
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.domain}
            </span>
            <div className="flex items-center gap-4">
              <a href={`mailto:${PROFILE.email}`} className="hover:text-foreground">
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>

        <ScrollToTop />
        <Toaster richColors position="top-right" />
      </div>
    </ThemeProvider>
  );
}
