import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { MotionButton } from '@/ui/Button/button';
import { iconAnimation } from '@/ui/util/animation';

export const ModeToggle = () => {
  const { setTheme, resolvedTheme: currentTheme } = useTheme();

  const toggleTheme = () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  // Both icons render on the server and in the browser; CSS shows the right
  // one, so the server HTML matches the first browser render whatever the
  // theme.
  return (
    <MotionButton
      variant='ghost'
      size='icon'
      onClick={toggleTheme}
      {...iconAnimation}
    >
      <Moon className='h-[1.2rem] w-[1.2rem] transition-colors dark:hidden' />
      <Sun className='h-[1.2rem] w-[1.2rem] transition-colors hidden dark:block' />
      <span className='sr-only'>Toggle theme</span>
    </MotionButton>
  );
};
