import Image from 'next/image';

// the caller makes it a link; the name next to the sun is its label
export const Logo = () => (
  <span className='flex items-center gap-2.5 text-[clamp(13px,4.1vw,16px)] font-bold tracking-[-0.01em] whitespace-nowrap text-foreground'>
    <Image src='/icon.png' alt='' width={28} height={28} loading='eager' />
    Solantis Consulting
  </span>
);
