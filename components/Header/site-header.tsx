'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BOOKING_PATH, PAGE_LINKS } from '@/lib/site-links';
import { COLUMN } from '@/ui/Band/band';
import { Button } from '@/ui/Button/button';
import { Logo } from '@/ui/Logo/logo';
import { ThemeToggle } from '@/ui/assets/ThemeToggle/theme-toggle';

export const SiteHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    const closeOnBack = () => {
      setIsMenuOpen(false);
    };
    addEventListener('keydown', closeOnEscape);
    addEventListener('popstate', closeOnBack);
    return () => {
      removeEventListener('keydown', closeOnEscape);
      removeEventListener('popstate', closeOnBack);
    };
  }, [isMenuOpen]);

  return (
    <header className='sticky top-0 z-40 border-b border-border bg-background'>
      <div className={cn(COLUMN, 'flex h-14 items-center gap-1 md:gap-6')}>
        <Link href='/' onClick={closeMenu} className='mr-auto'>
          <Logo />
        </Link>
        <nav aria-label='Pages' className='hidden gap-6 text-sm md:flex'>
          {PAGE_LINKS.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className='motion-hover hover:text-brand-accent aria-[current=page]:text-brand-accent'
            >
              {name}
            </Link>
          ))}
        </nav>
        <ThemeToggle className='hidden md:inline-flex' />
        <Button
          asChild
          variant='brand'
          size='small'
          className={isMenuOpen ? 'max-md:hidden' : undefined}
        >
          <Link href={BOOKING_PATH}>
            <span className='md:hidden'>Book a call</span>
            <span className='hidden md:inline'>Book a free call</span>
          </Link>
        </Button>
        <Button
          variant='brandIcon'
          size='tap'
          className='-mr-2.5 md:hidden'
          aria-label={isMenuOpen ? 'Close the menu' : 'Open the menu'}
          aria-expanded={isMenuOpen}
          aria-controls='phone-menu'
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
          }}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>
      <div
        id='phone-menu'
        data-menu={isMenuOpen ? 'open' : 'closed'}
        className='phone-menu glow-from-below fixed inset-x-0 top-[57px] bottom-0 overflow-y-auto md:hidden'
      >
        <nav aria-label='Menu' className={cn(COLUMN, 'py-6')}>
          {PAGE_LINKS.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              onClick={closeMenu}
              aria-current={pathname === href ? 'page' : undefined}
              className='motion-hover flex h-16 items-center text-[28px] font-bold tracking-[-0.02em] hover:text-brand-accent aria-[current=page]:text-brand-accent'
            >
              {name}
            </Link>
          ))}
          <ThemeToggle
            showLabel
            className='mt-4 h-16 w-full justify-start rounded-none border-t border-border px-0 text-base font-normal'
          />
          <Button
            asChild
            variant='brand'
            size='regular'
            className='mt-4 h-11 w-full text-[15px]'
          >
            <Link href={BOOKING_PATH} onClick={closeMenu}>
              Book a free call
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};
