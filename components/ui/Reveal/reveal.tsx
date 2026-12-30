'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// the share of the part that is in view when it appears
const SHOWN_SHARE = 0.2;

type RevealState = 'still' | 'waiting' | 'shown';

export const Reveal = ({
  className,
  ...props
}: React.ComponentProps<'div'>) => {
  const partRef = useRef<HTMLDivElement>(null);
  // the server sends "still", which is visible, so the content also shows
  // when the script never runs
  const [state, setState] = useState<RevealState>('still');

  useEffect(() => {
    const part = partRef.current;
    if (!part) return;
    let isFirstReport = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isFirstReport) {
          isFirstReport = false;
          // a part the visitor already sees doesn't disappear again
          if (entry.isIntersecting) observer.disconnect();
          else setState('waiting');
        } else if (entry.intersectionRatio >= SHOWN_SHARE) {
          setState('shown');
          observer.disconnect();
        }
      },
      { threshold: [0, SHOWN_SHARE] },
    );
    observer.observe(part);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={partRef}
      data-reveal={state}
      className={cn('motion-reveal', className)}
      {...props}
    />
  );
};
