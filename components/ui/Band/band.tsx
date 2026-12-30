import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// the width of the site's content, shared by the header and the footer
export const COLUMN = 'mx-auto w-full max-w-[1120px] px-4 md:px-6';

const bandVariants = cva('py-16 text-foreground md:py-26', {
  variants: {
    tone: {
      page: 'bg-background',
      card: 'bg-card',
      // on a dark page the band takes the card color, so it still stands out
      dark: 'dark bg-background dark:bg-card',
    },
  },
  defaultVariants: { tone: 'page' },
});

interface BandProps
  extends React.ComponentProps<'section'>,
    VariantProps<typeof bandVariants> {}

export const Band = ({ tone, className, children, ...props }: BandProps) => (
  <section className={cn(bandVariants({ tone }), className)} {...props}>
    <div className={COLUMN}>{children}</div>
  </section>
);
