import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onToggle}
      className="rounded-full w-10 h-10 transition-all duration-300 hover:bg-secondary"
    >
      {isDark ? (
        <Sun className="h-5 w-5 text-foreground transition-transform duration-300 rotate-0 hover:rotate-12" />
      ) : (
        <Moon className="h-5 w-5 text-foreground transition-transform duration-300 rotate-0 hover:-rotate-12" />
      )}
    </Button>
  );
}
