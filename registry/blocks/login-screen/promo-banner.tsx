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

export type LoginPromoSlide = {
  /** Words above the banner, outside it, at the top of the brand side. */
  intro?: { title: string; lead?: string };
  /** The promise, set large. A line break splits it. */
  title: string;
  /** What backs it, under the title. */
  lead?: string;
  /** The picture that fills the banner. Keep its left half calm and dark:
   *  the words sit there. About 1.9:1; it is cropped from the right side. */
  art: { src: string; alt?: string };
  /** What the slide talks about, as a row of round icons. They name it;
   *  they are not links. */
  highlights?: LoginPromoHighlight[];
};

export type LoginPromo = {
  /** The views of the brand side, in order. With one, it stays still. */
  slides: LoginPromoSlide[];
};

/** How long each view stays before the next one comes in. */
const SLIDE_MS = 6000;

// The dots draw from --foreground, which is dark on the light theme; on the
// banner, dark in both, they take the light ink of their own text color.
const DOTS_INK = { '--foreground': 'currentColor' } as CSSProperties;

function Slide({ intro, title, lead, art, highlights = [] }: LoginPromoSlide) {
  // One heading per view: the intro's when there is one, else the banner's.
  const TitleTag = intro ? 'p' : 'h2';

  return (
    <div className="flex h-full min-h-0 flex-col gap-6">
      {intro ? (
        <div className="flex max-w-xl flex-col gap-2 text-foreground dark:text-brand-ghost">
          <h2
            className={cn(typeClass('display'), 'm-0 text-balance')}
            style={{ fontVariationSettings: fontWeights.bold }}
          >
            {intro.title}
          </h2>
          {intro.lead ? (
            <p
              className={cn(typeClass('subtitle'), 'm-0 text-pretty text-muted-foreground')}
              style={{ fontVariationSettings: fontWeights.normal }}
            >
              {intro.lead}
            </p>
          ) : null}
        </div>
      ) : null}
      <div className="@container relative isolate mt-auto flex aspect-[1.9/1] w-full shrink-0 overflow-hidden rounded-2xl bg-brand-black text-brand-ghost ring-1 ring-brand-ghost/10 ring-inset">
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
          <TitleTag
            className={cn(
              typeClass('title'),
              'm-0 text-balance whitespace-pre-line @xl:text-display @xl:leading-(--lh-display)',
            )}
            style={{ fontVariationSettings: fontWeights.bold }}
          >
            {title}
          </TitleTag>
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

/**
 * The product's own advert on the brand side of the login, played as a
 * carousel: each view is a heading at the top and, at the very bottom, a
 * wide banner with a picture edge to edge and the promise on its left half.
 * The whole side changes with the view. The dots, on the banner's corner,
 * move it on their own and by click; the pointer or the keyboard focus over
 * it holds it, and reduced motion keeps it still.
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
      {/* Every view stays mounted, so its picture is already loaded when its
          turn comes. They cross on the slow spring. */}
      {slides.map((slide, position) => (
        <motion.div
          key={slide.title}
          aria-hidden={position === current ? undefined : true}
          className={cn('absolute inset-0', position !== current && 'pointer-events-none')}
          initial={false}
          animate={{ opacity: position === current ? 1 : 0 }}
          transition={spring.slow}
        >
          <Slide {...slide} />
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
          className="absolute right-3 bottom-2 z-10 text-brand-ghost"
          style={DOTS_INK}
        />
      ) : null}
    </div>
  );
}
