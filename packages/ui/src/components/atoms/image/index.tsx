'use client';

import { ComponentProps, ReactNode, useState } from 'react';
import { cn } from '../../../lib/utils';

export interface ImageProps extends Omit<
  ComponentProps<'img'>,
  'loading' | 'onLoad' | 'onError' | 'src'
> {
  src: string;
  alt: string;
  /** e.g. "16/9", "1/1" — reserves space and enables the loading skeleton. Omit for content-sized images like logos/icons. */
  aspectRatio?: string;
  /** Skip lazy-loading + hint the browser to fetch this first (use for above-the-fold images) */
  priority?: boolean;
  /** Widths to generate a srcset for, e.g. [400, 800, 1200] */
  widths?: number[];
  /** Sizes attribute, paired with `widths` */
  sizes?: string;
  /**
   * Given the base src and a target width, return a resized URL.
   * Plug in a CDN here later, e.g. (src, w) => `${src}?w=${w}&q=75&auto=format`
   * If omitted, plain `src` is used.
   */
  buildSrc?: (src: string, width: number) => string;
  /** Only takes effect when `aspectRatio` is set, since content-sized images have no box to show a skeleton in */
  showSkeleton?: boolean;
  fallback?: ReactNode;
  containerClassName?: string;
}

export const Image = ({
  src,
  alt,
  aspectRatio,
  priority = false,
  widths,
  sizes,
  buildSrc,
  showSkeleton = true,
  fallback,
  className,
  containerClassName,
  ...props
}: ImageProps) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    'loading',
  );

  const srcSet =
    widths && buildSrc
      ? widths.map((w) => `${buildSrc(src, w)} ${w}w`).join(', ')
      : undefined;

  const resolvedSrc =
    widths && buildSrc ? buildSrc(src, Math.max(...widths)) : src;

  const hasBox = !!aspectRatio;

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        hasBox ? 'block bg-gray-1/10' : 'inline-block',
        containerClassName,
      )}
      style={hasBox ? { aspectRatio } : undefined}
    >
      {hasBox && showSkeleton && status === 'loading' && (
        <div className="absolute inset-0 animate-pulse bg-gray-2/30" />
      )}

      {status === 'error' ? (
        (fallback ?? (
          <div className="flex h-full w-full items-center justify-center text-sm text-gray-3">
            Image unavailable
          </div>
        ))
      ) : (
        <img
          src={resolvedSrc}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={cn(
            hasBox && 'h-full w-full object-cover',
            'transition-opacity duration-300',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
            className,
          )}
          {...props}
        />
      )}
    </div>
  );
};
