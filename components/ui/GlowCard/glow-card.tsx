import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const glowCardVariants = cva(
  'glow-behind rounded-card border border-border bg-card p-6 text-card-foreground md:p-10',
  {
    variants: {
      glow: {
        lavender: '[--glow:var(--brand-1)]',
        periwinkle: '[--glow:var(--brand-2)]',
        sky: '[--glow:var(--brand-3)]',
        aqua: '[--glow:var(--brand-4)]',
      },
      isMain: { true: 'shadow-card-glow', false: '' },
    },
    defaultVariants: { glow: 'periwinkle', isMain: false },
  },
);

interface GlowCardProps
  extends React.ComponentProps<'div'>,
    VariantProps<typeof glowCardVariants> {}

export const GlowCard = ({
  glow,
  isMain,
  className,
  ...props
}: GlowCardProps) => (
  <div
    className={cn(glowCardVariants({ glow, isMain }), className)}
    {...props}
  />
);
