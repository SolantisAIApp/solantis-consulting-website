'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { Button } from '@/ui/Button/button';

interface ThemeToggleProps {
  className?: string;
  // shows the text next to the icon; without it only screen readers get it
  showLabel?: boolean;
}

export const ThemeToggle = ({
  className,
  showLabel = false,
}: ThemeToggleProps) => {
  const { setTheme, resolvedTheme: currentTheme } = useTheme();

  const toggleTheme = () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  const labelClass = showLabel ? '' : 'sr-only';

  // Both icons render on the server and in the browser; CSS shows the right
  // one, so the server HTML matches the first browser render whatever the
  // theme.
  return (
    <Button
      variant='brandIcon'
      size='square'
      onClick={toggleTheme}
      className={cn('gap-2.5', className)}
    >
      <Moon size={18} className='dark:hidden' />
      <span className={cn(labelClass, 'dark:hidden')}>
        Switch to the dark theme
      </span>
      <Sun size={18} className='hidden dark:block' />
      <span className={cn(labelClass, 'hidden dark:block')}>
        Switch to the light theme
      </span>
    </Button>
  );
};
