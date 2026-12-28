'use client';

import type { IconComponent } from '#lib/icon-context';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';
import { cn } from '#lib/utils';

export type LoginPromoHighlight = {
  icon: IconComponent;
  title: string;
};

export type LoginPromo = {
  /** The promise, set large. A line break splits it. */
  title: string;
  /** What backs it, under the title. */
  lead?: string;
  /** The picture that fills the banner. Keep its left half calm and dark:
   *  the words sit there. About 1.9:1; it is cropped from the right side. */
  art: { src: string; alt?: string };
  /** The product's modules, as a row of round icons. They name what is
   *  inside; they are not links. */
  highlights?: LoginPromoHighlight[];
};

/**
 * The product's own advert on the brand side of the login: one wide banner
 * with a picture edge to edge, the promise on its left half and the modules
 * as a row of round icons. It stays dark in both themes, like the picture
 * it frames.
 */
export function LoginPromoBanner({
  title,
  lead,
  art,
  highlights = [],
  className,
}: LoginPromo & { className?: string }) {
  return (
    <div className={cn('flex h-full min-h-0 flex-col justify-center', className)}>
      <div className="@container relative isolate flex aspect-[1.9/1] w-full overflow-hidden rounded-2xl bg-brand-black text-brand-ghost ring-1 ring-brand-ghost/10 ring-inset">
        <img
          src={art.src}
          alt={art.alt ?? ''}
          className="absolute inset-0 -z-10 size-full object-cover object-right"
        />
        {/* The scrim that keeps the words readable over the picture. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-black/80 via-brand-black/45 to-transparent"
        />
        <div className="flex w-[56%] flex-col justify-center gap-2 p-5 @2xl:gap-3 @2xl:p-8">
          <h2
            className={cn(
              typeClass('title'),
              'm-0 text-balance whitespace-pre-line @xl:text-display @xl:leading-(--lh-display)',
            )}
            style={{ fontVariationSettings: fontWeights.bold }}
          >
            {title}
          </h2>
          {lead ? (
            <p
              className={cn(typeClass('caption'), 'm-0 text-pretty text-brand-lavender')}
              style={{ fontVariationSettings: fontWeights.normal }}
            >
              {lead}
            </p>
          ) : null}
          {highlights.length > 0 ? (
            <ul className="m-0 mt-1 flex list-none flex-wrap gap-2 p-0 @2xl:mt-3 @2xl:gap-3">
              {highlights.map(({ icon: Icon, title: label }) => (
                <li
                  key={label}
                  title={label}
                  className="flex size-8 items-center justify-center rounded-full bg-brand-ghost/10 ring-1 ring-brand-ghost/10 ring-inset backdrop-blur-sm @2xl:size-10"
                >
                  <span aria-hidden className="flex">
                    <Icon size={16} />
                  </span>
                  <span className="sr-only">{label}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
