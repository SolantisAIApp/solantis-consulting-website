'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/ui/Button/button';
import { GlowCard } from '@/ui/GlowCard/glow-card';
import { Reveal } from '@/ui/Reveal/reveal';

interface SampleProps {
  // how often "Replay" was pressed; 0 shows the finished state
  runs: number;
}

const SAMPLE_BOX =
  'grid h-20 w-40 place-items-center rounded-lg border border-border bg-card text-sm';

const HoverSample = ({ runs }: SampleProps) => (
  <Button
    variant='brand'
    size='large'
    className={cn('motion-hover', runs % 2 === 1 && 'bg-primary-hover')}
  >
    Point at me
  </Button>
);

const EnterSample = ({ runs }: SampleProps) => (
  <div key={runs} className={cn(SAMPLE_BOX, runs > 0 && 'motion-enter')}>
    A part of a page
  </div>
);

const RevealSample = ({ runs }: SampleProps) => {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (runs > 0) boxRef.current?.scrollTo({ top: 400 });
  }, [runs]);

  return (
    <div
      key={runs}
      ref={boxRef}
      tabIndex={0}
      role='group'
      aria-label='A small page to scroll'
      className='h-40 w-56 overflow-y-auto rounded-lg border border-border p-4 motion-safe:scroll-smooth'
    >
      <p className='mb-40 text-sm'>Scroll down in this box.</p>
      <Reveal className={SAMPLE_BOX}>Now in view</Reveal>
    </div>
  );
};

const DrawSample = ({ runs }: SampleProps) => (
  <svg
    key={runs}
    viewBox='0 0 220 90'
    className='w-56 text-brand-2-strong'
    aria-hidden
  >
    <path
      d='M10 80 Q80 -30 130 45 T210 15'
      pathLength={1}
      fill='none'
      stroke='currentColor'
      strokeWidth={4}
      strokeLinecap='round'
      className={cn(runs > 0 && 'motion-draw')}
    />
  </svg>
);

const FlipSample = ({ runs }: SampleProps) => {
  const [clicks, setClicks] = useState(0);
  const isFlipped = (runs + clicks) % 2 === 1;
  return (
    <button
      type='button'
      aria-expanded={isFlipped}
      onClick={() => {
        setClicks(clicks + 1);
      }}
      className='motion-flip'
    >
      <span className='motion-flip-faces'>
        <span className={SAMPLE_BOX} aria-hidden={isFlipped}>
          The question
        </span>
        <span className={SAMPLE_BOX} aria-hidden={!isFlipped}>
          The answer
        </span>
      </span>
    </button>
  );
};

const SLIDES = ['First card', 'Second card', 'Third card'];

const SlideSample = ({ runs }: SampleProps) => {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || runs === 0) return;
    const step = (track.scrollWidth - track.clientWidth) / (SLIDES.length - 1);
    track.scrollTo({ left: step * (runs % SLIDES.length) });
  }, [runs]);

  return (
    <div
      ref={trackRef}
      tabIndex={0}
      role='group'
      aria-label='Three cards to swipe'
      className='motion-slide w-56 gap-4 px-8'
    >
      {SLIDES.map((name) => (
        <div key={name} className={SAMPLE_BOX}>
          {name}
        </div>
      ))}
    </div>
  );
};

const ExpandSample = ({ runs }: SampleProps) => (
  <div className='w-56 rounded-lg border border-border bg-card p-4 text-sm'>
    <p className='font-semibold'>A question</p>
    <div className='motion-expand' data-open={runs % 2 === 0}>
      <div>
        <p className='pt-2'>The answer opens to its own height.</p>
      </div>
    </div>
  </div>
);

const LightSample = ({ runs }: SampleProps) => {
  const boxRef = useRef<HTMLDivElement>(null);

  const moveLight = (left: number, top: number) => {
    boxRef.current?.style.setProperty('--light-x', `${String(left)}px`);
    boxRef.current?.style.setProperty('--light-y', `${String(top)}px`);
  };

  useEffect(() => {
    if (runs > 0) moveLight(runs % 2 === 1 ? 70 : 0, runs % 2 === 1 ? -30 : 0);
  }, [runs]);

  return (
    <div
      ref={boxRef}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        moveLight(
          event.clientX - box.left - box.width / 2,
          event.clientY - box.top - box.height / 2,
        );
      }}
      className='motion-light grid size-full place-items-center text-sm'
    >
      Move the pointer here
    </div>
  );
};

const BRANCHES = [
  'M200 316 V96',
  'M200 262 L146 208 V150',
  'M200 262 L254 208 V166',
  'M200 206 L112 118 V84',
  'M200 206 L288 118 V70',
  'M200 152 L168 120 V56',
  'M200 152 L232 120 V40',
];

const DOTS = [
  { left: 200, top: 96, color: 'fill-brand-2-strong' },
  { left: 146, top: 150, color: 'fill-brand-1-strong' },
  { left: 254, top: 166, color: 'fill-brand-3-strong' },
  { left: 112, top: 84, color: 'fill-brand-3-strong' },
  { left: 288, top: 70, color: 'fill-brand-1-strong' },
  { left: 168, top: 56, color: 'fill-brand-4-strong' },
  { left: 232, top: 40, color: 'fill-brand-2-strong' },
];

const TreeSample = ({ runs }: SampleProps) => (
  <svg
    key={runs}
    viewBox='0 0 400 380'
    className={cn('h-52 text-foreground', runs > 0 && 'motion-tree')}
    aria-hidden
  >
    <defs>
      <linearGradient id='sample-sun' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stopColor='var(--brand-1)' />
        <stop offset='.5' stopColor='var(--brand-2)' />
        <stop offset='1' stopColor='var(--brand-4)' />
      </linearGradient>
      <clipPath id='sample-ground'>
        <rect width='400' height='318' />
      </clipPath>
    </defs>
    <g clipPath='url(#sample-ground)'>
      <path
        className='tree-sun'
        d='M70 314 A130 130 0 0 1 330 314 Z'
        fill='url(#sample-sun)'
      />
    </g>
    <g fill='none' stroke='currentColor' strokeWidth='5' strokeLinecap='round'>
      {BRANCHES.map((path) => (
        <path key={path} className='tree-branch' pathLength={1} d={path} />
      ))}
    </g>
    <g className='tree-dots'>
      {DOTS.map(({ left, top, color }) => (
        <circle key={left} cx={left} cy={top} r='9' className={color} />
      ))}
    </g>
    <g className='fill-primary'>
      <rect
        className='tree-row'
        x='40'
        y='322'
        width='320'
        height='16'
        rx='8'
      />
      <rect
        className='tree-row'
        x='92'
        y='350'
        width='216'
        height='12'
        rx='6'
        fillOpacity='.6'
      />
    </g>
  </svg>
);

const MOTIONS = [
  {
    name: 'Hover',
    timing: 'The color changes in 150 ms. Nothing grows or shrinks.',
    usedIn: 'Buttons and links',
    Sample: HoverSample,
  },
  {
    name: 'Enter',
    timing: 'Rises 20 px while it fades in, in 500 ms.',
    usedIn: 'The top of a page',
    Sample: EnterSample,
  },
  {
    name: 'Reveal on scroll',
    timing: 'The same movement, once, when a fifth of the part is in view.',
    usedIn: 'Photos and facts further down a page',
    Sample: RevealSample,
  },
  {
    name: 'Draw',
    timing: 'A line draws itself along its path in 900 ms.',
    usedIn: 'Lines in the drawings',
    Sample: DrawSample,
  },
  {
    name: 'Flip',
    timing: 'A card turns to its back in 500 ms.',
    usedIn: 'The question cards',
    Sample: FlipSample,
  },
  {
    name: 'Slide',
    timing:
      'Moves one card and snaps it to the middle. Only a visitor moves it.',
    usedIn: 'The service carousel',
    Sample: SlideSample,
  },
  {
    name: 'Expand',
    timing: 'Opens to its height in 250 ms. The phone menu fades in as fast.',
    usedIn: 'Parts that open',
    Sample: ExpandSample,
  },
  {
    name: 'Light that follows the pointer',
    timing:
      'Arrives 600 ms after the pointer. Without one it stays in the middle.',
    usedIn: 'The top of Home',
    Sample: LightSample,
  },
  {
    name: 'Tree that grows from the logo',
    timing:
      'The rows widen, the sun rises, the branches draw one after another, and the dots fade in. 2.7 seconds in all.',
    usedIn: 'The three steps on Home and the service drawing',
    Sample: TreeSample,
  },
];

const MotionCard = ({
  name,
  timing,
  usedIn,
  Sample,
}: (typeof MOTIONS)[number]) => {
  const [runs, setRuns] = useState(0);
  return (
    <GlowCard className='flex flex-col gap-3 p-5 md:p-6'>
      <div data-sample className='grid h-56 place-items-center'>
        <Sample runs={runs} />
      </div>
      <div className='flex items-center justify-between gap-4'>
        <h3 className='text-lg font-bold'>{name}</h3>
        <Button
          variant='brandOutline'
          size='small'
          onClick={() => {
            setRuns(runs + 1);
          }}
        >
          Replay<span className='sr-only'>{` ${name}`}</span>
        </Button>
      </div>
      <p className='text-sm'>{timing}</p>
      <p className='text-sm'>
        <strong>Used in:</strong> {usedIn}
      </p>
    </GlowCard>
  );
};

export const MotionSamples = () => (
  <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
    {MOTIONS.map((motion) => (
      <MotionCard key={motion.name} {...motion} />
    ))}
  </div>
);
