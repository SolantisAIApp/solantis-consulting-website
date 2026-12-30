import { cn } from '@/lib/utils';

export const ImagePlaceholder: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div
    className={cn(
      'mx-auto flex h-56 w-64 max-w-full items-center justify-center rounded-lg border-2 border-dashed border-(--old-faded-text) p-5 text-center font-body text-sm text-(--color-foreground)',
      className,
    )}
  >
    Image placeholder
  </div>
);
