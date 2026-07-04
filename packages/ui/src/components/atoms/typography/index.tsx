'use client';

import * as React from 'react';
import { cn } from '../../../lib/utils';

const variantConfig = {
  h1: {
    tag: 'h1',
    className: 'text-[32px] font-bold leading-tight tracking-tight scroll-m-20',
  },
  h2: {
    tag: 'h2',
    className: 'text-[28px] font-bold leading-tight tracking-tight scroll-m-20',
  },
  h3: {
    tag: 'h3',
    className: 'text-2xl font-bold leading-tight tracking-tight scroll-m-20',
  },
  h4: {
    tag: 'h4',
    className: 'text-xl font-bold leading-tight tracking-tight scroll-m-20',
  },
  h5: {
    tag: 'h5',
    className: 'text-lg font-bold leading-tight tracking-tight scroll-m-20',
  },
  h6: {
    tag: 'h6',
    className: 'text-base font-bold leading-tight tracking-tight scroll-m-20',
  },

  'l-bold': { tag: 'p', className: 'text-lg font-bold leading-7' },
  'l-regular': { tag: 'p', className: 'text-lg font-normal leading-7' },
  'm-bold': { tag: 'p', className: 'text-base font-bold leading-6' },
  'm-regular': { tag: 'p', className: 'text-base font-normal leading-6' },
  's-bold': { tag: 'p', className: 'text-sm font-bold leading-5' },
  's-regular': { tag: 'p', className: 'text-sm font-normal leading-5' },
  'xs-bold': { tag: 'p', className: 'text-xs font-bold leading-4' },
  'xs-regular': { tag: 'p', className: 'text-xs font-normal leading-4' },
} as const;

export type TypographyVariant = keyof typeof variantConfig;

type PolymorphicProps<T extends React.ElementType> = {
  variant: TypographyVariant;
  as?: T;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;

export function Typography<T extends React.ElementType = 'p'>({
  variant,
  as,
  className,
  children,
  ...props
}: PolymorphicProps<T>) {
  const config = variantConfig[variant];
  const Component = (as ?? config.tag) as React.ElementType;

  return (
    <Component className={cn(config.className, className)} {...props}>
      {children}
    </Component>
  );
}
