import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Menu } from 'lucide-react';
import { MotionSamples } from '@/components/DesignReference/motion-samples';
import { Band, COLUMN } from '@/ui/Band/band';
import { Button } from '@/ui/Button/button';
import { GlowCard } from '@/ui/GlowCard/glow-card';
import { TwoPartHeading } from '@/ui/Heading/heading';
import { Logo } from '@/ui/Logo/logo';

export const metadata: Metadata = {
  title: 'Design reference',
  robots: { index: false, follow: false },
};

// decided on each request, so a preview build that goes live hides it too
export const dynamic = 'force-dynamic';

const GLOWS = ['lavender', 'periwinkle', 'sky', 'aqua'] as const;
const PART_NAME = 'mb-5 text-2xl font-bold';

const DesignReferencePage = () => {
  if (process.env.VERCEL_ENV === 'production') notFound();

  return (
    <main>
      <div className={`${COLUMN} grid gap-14 pt-16`}>
        <TwoPartHeading
          as='h1'
          first='Design reference.'
          second='Every part.'
        />
        <section>
          <h2 className={PART_NAME}>Logo</h2>
          <Logo />
        </section>
        <section>
          <h2 className={PART_NAME}>Two-part heading</h2>
          <TwoPartHeading
            as='h2'
            first='The first part.'
            second='The second part.'
          />
        </section>
        <section>
          <h2 className={PART_NAME}>Button</h2>
          <div className='flex flex-wrap items-center gap-4'>
            <Button variant='brand' size='large'>
              Large, 48 px
            </Button>
            <Button variant='brandOutline' size='large'>
              Outline, 48 px
            </Button>
            <Button variant='brand' size='regular'>
              Regular, 36 px
            </Button>
            <Button variant='brandOutline' size='regular'>
              Outline, 36 px
            </Button>
            <Button variant='brand' size='small'>
              Header, 32 px
            </Button>
            <Button variant='brandIcon' size='tap' aria-label='Icon, 44 px'>
              <Menu size={20} />
            </Button>
          </div>
        </section>
        <section className='pb-16'>
          <h2 className={PART_NAME}>Glow card</h2>
          <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
            {GLOWS.map((glow) => (
              <GlowCard key={glow} glow={glow}>
                {glow}
              </GlowCard>
            ))}
          </div>
          <GlowCard isMain className='mt-10'>
            The main card of a page
          </GlowCard>
        </section>
      </div>
      <Band tone='page' className='border-t border-border'>
        <h2 className={PART_NAME}>Band</h2>
        <p>In the page color.</p>
      </Band>
      <Band tone='card'>In the card color.</Band>
      <Band tone='dark'>Always dark.</Band>
      <Band>
        <h2 className={PART_NAME}>Motions</h2>
        <MotionSamples />
      </Band>
    </main>
  );
};

export default DesignReferencePage;
