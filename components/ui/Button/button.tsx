'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        brand:
          'rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover',
        brandOutline:
          'rounded-lg border border-line-strong text-foreground hover:bg-accent',
        brandIcon: 'rounded-lg text-foreground hover:bg-accent',
        // the variants below belong to the old pages
        default: '',
        destructive:
          'cursor-pointer border border-(--color-foreground) text-(--color-foreground) bg-transparent  hover:border-(--color-destructive) hover:text-(--color-destructive)',
        outline:
          'cursor-pointer border border-(--color-foreground) text-(--color-foreground) bg-(--color-background) hover:border-(--old-brand) hover:text-(--old-brand)',
        cta: 'bg-(--old-brand) text-white hover:small-shadow rounded-full font-bold lg:font-normal font-display tracking-wider lg:tracking-[0.007em]',
        ghost: 'text-(--color-foreground) transition-colors',
        link: 'text-(--color-foreground)',
        gradient: 'text-transparent font-bold font-display uppercase text-xl',
      },
      size: {
        small: 'h-8 px-3.5 text-[13px]',
        regular: 'h-9 px-4',
        large: 'h-12 px-7 text-base',
        square: 'size-9',
        // the smallest size a thumb hits easily
        tap: 'size-11',
        // the sizes below belong to the old pages
        default: 'h-11 px-4 py-2',
        xs: 'min-h-6 rounded-full px-4 py-1 text-base',
        sm: 'min-h-9 rounded-full px-5 py-1 lg:py-0 text-2xl lg:text-sm',
        lg: 'h-11 rounded-full px-8',
        icon: 'h-11 w-11',
        iconLarge: 'h-22 w-22',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  className?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

const MotionButton = motion.create(Button);

export { Button, MotionButton, buttonVariants };
