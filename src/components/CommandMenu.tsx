import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import {
  Briefcase,
  Copy,
  Cpu,
  Download,
  FileText,
  Layers,
  Linkedin,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { PROFILE } from '@/data/portfolio';

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const navigate = useNavigate();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const jumpTo = (hash: string) => {
    onOpenChange(false);
    navigate('/');
    setTimeout(() => {
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    toast.success('Email copied to clipboard', { description: PROFILE.email });
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Jump to section, copy email, or switch theme..." />
      <CommandList>
        <CommandEmpty>No matching action found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => jumpTo('#systems')}>
            <Layers className="mr-2 h-4 w-4 text-primary" />
            <span>Systems &amp; Case Studies</span>
          </CommandItem>
          <CommandItem onSelect={() => jumpTo('#experience')}>
            <Briefcase className="mr-2 h-4 w-4 text-primary" />
            <span>Experience &amp; Engineering Principles</span>
          </CommandItem>
          <CommandItem onSelect={() => jumpTo('#skills')}>
            <Cpu className="mr-2 h-4 w-4 text-primary" />
            <span>Technical Stack &amp; Credentials</span>
          </CommandItem>
          <CommandItem onSelect={() => jumpTo('#about')}>
            <User className="mr-2 h-4 w-4 text-primary" />
            <span>About Me</span>
          </CommandItem>
          <CommandItem onSelect={() => jumpTo('#contact')}>
            <Mail className="mr-2 h-4 w-4 text-primary" />
            <span>Contact Form</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              navigate('/resume');
            }}
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>Open Interactive Resume</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open(PROFILE.resumeDriveUrl, '_blank', 'noopener,noreferrer');
            }}
          >
            <Download className="mr-2 h-4 w-4" />
            <span>Open / Download Resume PDF</span>
          </CommandItem>
          <CommandItem onSelect={copyEmail}>
            <Copy className="mr-2 h-4 w-4" />
            <span>Copy Email ({PROFILE.email})</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
            }}
          >
            <Linkedin className="mr-2 h-4 w-4" />
            <span>Open LinkedIn Profile</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
              onOpenChange(false);
            }}
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="mr-2 h-4 w-4" />
            ) : (
              <Moon className="mr-2 h-4 w-4" />
            )}
            <span>Switch to {resolvedTheme === 'dark' ? 'Light' : 'Dark'} Mode</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
