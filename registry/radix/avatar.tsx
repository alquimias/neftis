'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { Avatar as AvatarPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { useShape } from '#lib/shape-context';
import { useSizeVariant } from '#lib/size-context';

// A person mark: a photo, or initials on the accent surface when the photo
// is missing. The radius follows the shape context, and the initials sit on
// the caption step of the type scale so they match every other compact label.

const avatarVariants = cva('relative inline-flex shrink-0 select-none overflow-hidden', {
  variants: {
    size: {
      default: 'size-8',
      compact: 'size-6',
      lg: 'size-10',
    },
  },
  defaultVariants: { size: 'default' },
});

type AvatarSize = NonNullable<VariantProps<typeof avatarVariants>['size']> | 'sm';

interface AvatarProps
  extends ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
    Omit<VariantProps<typeof avatarVariants>, 'size'> {
  /** `sm` is the compact step. `lg` is the profile mark, one step above default. */
  size?: AvatarSize;
}

const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size = 'default', ...props }, ref) => {
    const shape = useShape();
    const step = size === 'sm' ? 'compact' : size;
    return (
      <AvatarPrimitive.Root
        ref={ref}
        data-slot="avatar"
        data-size={step}
        className={cn(avatarVariants({ size: step }), shape.item, className)}
        {...props}
      />
    );
  },
);
Avatar.displayName = 'Avatar';

const AvatarImage = forwardRef<
  HTMLImageElement,
  ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    data-slot="avatar-image"
    className={cn('aspect-square size-full object-cover', className)}
    {...props}
  />
));
AvatarImage.displayName = 'AvatarImage';

const AvatarFallback = forwardRef<
  HTMLSpanElement,
  ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, style, ...props }, ref) => {
  const compact = useSizeVariant() === 'compact';
  return (
    <AvatarPrimitive.Fallback
      ref={ref}
      data-slot="avatar-fallback"
      className={cn(
        'flex size-full items-center justify-center bg-accent text-foreground',
        compact
          ? 'text-[length:var(--fs-micro,11px)] leading-[var(--lh-micro,14px)]'
          : 'text-[length:var(--fs-caption,12px)] leading-[var(--lh-caption,16px)]',
        className,
      )}
      style={{ fontVariationSettings: fontWeights.normal, ...style }}
      {...props}
    />
  );
});
AvatarFallback.displayName = 'AvatarFallback';

export { Avatar, AvatarImage, AvatarFallback, avatarVariants };
export type { AvatarProps, AvatarSize };
