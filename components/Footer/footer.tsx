import Link from 'next/link';
import { cn } from '@/lib/utils';
import { BOOKING_PATH, PAGE_LINKS, PROFILE_LINKS } from '@/lib/site-links';
import { PrivacyPolicyModal } from '@/components/Modal/modal';
import { COLUMN } from '@/ui/Band/band';
import { Logo } from '@/ui/Logo/logo';

const FOOTER_LINK =
  'text-brand-accent underline underline-offset-4 hover:opacity-80';

const Footer = () => (
  <footer className='border-t border-border bg-background pt-6 pb-12 text-sm'>
    <div className={cn(COLUMN, 'flex flex-wrap items-center gap-x-6 gap-y-3')}>
      <Link href='/' className='mr-auto'>
        <Logo />
      </Link>
      {PAGE_LINKS.map(({ name, href }) => (
        <Link key={href} href={href} className={FOOTER_LINK}>
          {name}
        </Link>
      ))}
      <Link href={BOOKING_PATH} className={FOOTER_LINK}>
        Book a free call
      </Link>
      {PROFILE_LINKS.map(({ name, href }) => (
        <a
          key={href}
          href={href}
          target='_blank'
          rel='noopener noreferrer'
          className={FOOTER_LINK}
        >
          {name}
        </a>
      ))}
      <PrivacyPolicyModal triggerClassName={FOOTER_LINK} />
    </div>
  </footer>
);

export default Footer;
