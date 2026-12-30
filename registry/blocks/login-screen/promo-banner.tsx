'use client';

import { useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';

import { CarouselDots } from '#components/ui/carousel-dots';
import type { IconComponent } from '#lib/icon-context';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';
import { spring } from '#lib/springs';
import { cn } from '#lib/utils';

export type LoginPromoHighlight = {
  icon: IconComponent;
  title: string;
};

/** One poster: a huge headline, a line under it and the names of what is
 *  inside, on a flat brand color. */
export type LoginPromoSlide = {
  /** The promise, set as large as the screen allows. A few words. */
  title: string;
  lead?: string;
  /** Drawn very large and faint in the corner. It only decorates. */
  mark: IconComponent;
  /** Labeled chips. They name what is inside; they are not links. */
  highlights?: LoginPromoHighlight[];
};

export type LoginPromo = {
  /** The views of the brand side, in order. With one, it stays still. */
  slides: LoginPromoSlide[];
};

/** How long each view stays before the next one comes in. */
const SLIDE_MS = 6000;

/** The colors the views take in turn, all from the brand seeds, so a poster
 *  reads the same on the light and the dark theme. */
const SURFACES = [
  {
    // The ring keeps the black card apart from a dark page.
    card: 'bg-brand-black ring-1 ring-brand-ghost/10 ring-inset',
    ink: 'text-brand-ghost',
    chip: 'bg-brand-ghost/10',
  },
  { card: 'bg-brand-indigo', ink: 'text-brand-ghost', chip: 'bg-brand-ghost/15' },
  { card: 'bg-brand-soft', ink: 'text-brand-black', chip: 'bg-brand-black/10' },
  { card: 'bg-brand-peri', ink: 'text-brand-black', chip: 'bg-brand-black/10' },
] as const;

const surfaceOf = (position: number) => SURFACES[position % SURFACES.length]!;

// The dots draw from --foreground, which follows the page theme. On a poster
// they take the poster's own ink instead.
const OWN_INK = { '--foreground': 'currentColor' } as CSSProperties;

const semibold = { fontVariationSettings: fontWeights.semibold };
const heavy = { fontVariationSettings: fontWeights.bold };

// The headline drops one marketing step on a narrow or short screen, so the
// poster never cuts its own words.
const headline = cn(
  'text-[length:var(--fs-marketing-headline-lg)] leading-[var(--lh-marketing-headline-lg)] tracking-[var(--ls-marketing-headline-lg)]',
  '[@media(min-width:80rem)_and_(min-height:48rem)]:text-[length:var(--fs-marketing-display)]',
  '[@media(min-width:80rem)_and_(min-height:48rem)]:leading-[var(--lh-marketing-display)]',
  '[@media(min-width:80rem)_and_(min-height:48rem)]:tracking-[var(--ls-marketing-display)]',
);

function Poster({
  title,
  lead,
  mark: Mark,
  highlights = [],
  position,
}: LoginPromoSlide & { position: number }) {
  const surface = surfaceOf(position);

  return (
    <div
      className={cn(
        'relative isolate flex h-full min-h-0 flex-col justify-between gap-6 overflow-hidden rounded-2xl p-8 xl:p-10',
        surface.card,
        surface.ink,
      )}
    >
      <span aria-hidden className="absolute -right-24 -bottom-32 -z-10 flex opacity-10">
        <Mark size={420} strokeWidth={1} />
      </span>
      <h2 className={cn(headline, 'm-0 max-w-[9ch] text-balance')} style={heavy}>
        {title}
      </h2>
      {/* The bottom padding leaves the corner to the dots. */}
      <div className="flex flex-col gap-4 pb-6">
        {lead ? (
          <p
            className="m-0 max-w-[30ch] text-pretty text-[length:var(--fs-marketing-lead)] leading-[var(--lh-marketing-lead)]"
            style={semibold}
          >
            {lead}
          </p>
        ) : null}
        {highlights.length > 0 ? (
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {highlights.map(({ icon: Icon, title: label }) => (
              <li
                key={label}
                className={cn(
                  typeClass('body'),
                  'flex items-center gap-2 rounded-full px-3 py-1.5',
                  surface.chip,
                )}
              >
                <span aria-hidden className="flex">
                  <Icon size={14} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

/**
 * The product's own advert on the brand side of the login, played as a
 * carousel of posters. Each view is one huge headline on the next brand
 * color. The dots move it on their own and by click; the pointer or the
 * keyboard focus over it holds it, and reduced motion keeps it still.
 */
export function LoginPromoBanner({ slides, className }: LoginPromo & { className?: string }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const current = index < slides.length ? index : 0;
  const carousel = slides.length > 1;

  return (
    <div
      role={carousel ? 'region' : undefined}
      aria-roledescription={carousel ? 'carrusel' : undefined}
      aria-label={carousel ? 'Vistas del producto' : undefined}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className={cn('relative h-full min-h-0', className)}
    >
      {/* Every view stays mounted and they cross on the slow spring. */}
      {slides.map((slide, position) => (
        <motion.div
          // The list never reorders, so the position names the view.
          key={position}
          aria-hidden={position === current ? undefined : true}
          className={cn('absolute inset-0', position !== current && 'pointer-events-none')}
          initial={false}
          animate={{ opacity: position === current ? 1 : 0 }}
          transition={spring.slow}
        >
          <Poster {...slide} position={position} />
        </motion.div>
      ))}
      {carousel ? (
        <CarouselDots
          count={slides.length}
          value={current}
          onValueChange={setIndex}
          autoplay={{ duration: SLIDE_MS, paused: hovered || focused }}
          getLabel={(position) => `Ver la vista ${position + 1} de ${slides.length}`}
          aria-label="Vistas"
          className={cn('absolute right-4 bottom-4 z-10', surfaceOf(current).ink)}
          style={OWN_INK}
        />
      ) : null}
    </div>
  );
}
