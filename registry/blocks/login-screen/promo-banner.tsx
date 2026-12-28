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

type Intro = { title: string; lead?: string };

/** A picture that fills its frame. Keep its left half calm and dark when
 *  words sit on it; it is cropped from the right side. */
export type LoginPromoArt = { src: string; alt?: string };

/** An icon, a short name and one line about it. */
export type LoginPromoPoint = LoginPromoHighlight & { detail: string };

/** One wide picture with the promise on its left half. */
export type LoginPromoBannerSlide = {
  kind: 'banner';
  /** Words above the banner, outside it, at the top of the brand side. */
  intro?: Intro;
  /** The promise, set large. A line break splits it. */
  title: string;
  lead?: string;
  art: LoginPromoArt;
  /** A row of round icons. They name what is inside; they are not links. */
  highlights?: LoginPromoHighlight[];
};

/** A grid of tiles: a headline, an emblem, a picture and the modules. */
export type LoginPromoBentoSlide = {
  kind: 'bento';
  intro?: Intro;
  headline: string;
  emblem: IconComponent;
  art: LoginPromoArt;
  /** One short sentence, on its own light tile. */
  note: string;
  modules: LoginPromoHighlight[];
};

/** Words alone: a large title and a few points under it. */
export type LoginPromoStatementSlide = {
  kind: 'statement';
  title: string;
  lead?: string;
  points: LoginPromoPoint[];
};

/** A process, one card per step, in order. */
export type LoginPromoStepsSlide = {
  kind: 'steps';
  intro?: Intro;
  steps: LoginPromoPoint[];
};

export type LoginPromoSlide =
  LoginPromoBannerSlide | LoginPromoBentoSlide | LoginPromoStatementSlide | LoginPromoStepsSlide;

export type LoginPromo = {
  /** The views of the brand side, in order. With one, it stays still. */
  slides: LoginPromoSlide[];
};

/** How long each view stays before the next one comes in. */
const SLIDE_MS = 6000;

// The dots draw from --foreground, which is dark on the light theme; over a
// dark tile they take the light ink of their own text color.
const LIGHT_INK = { '--foreground': 'currentColor' } as CSSProperties;

/** The views that end on a dark surface under the dots. */
const DARK_CORNER: ReadonlySet<LoginPromoSlide['kind']> = new Set(['banner', 'bento']);

const strong = { fontVariationSettings: fontWeights.semibold };
const heavy = { fontVariationSettings: fontWeights.bold };
const plain = { fontVariationSettings: fontWeights.normal };

function IntroBlock({ title, lead }: Intro) {
  return (
    <div className="flex max-w-xl flex-col gap-2 text-foreground dark:text-brand-ghost">
      <h2 className={cn(typeClass('display'), 'm-0 text-balance')} style={heavy}>
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(typeClass('subtitle'), 'm-0 text-pretty text-muted-foreground')}
          style={plain}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

function BannerView({ intro, title, lead, art, highlights = [] }: LoginPromoBannerSlide) {
  // One heading per view: the intro's when there is one, else the banner's.
  const TitleTag = intro ? 'p' : 'h2';

  return (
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
          style={heavy}
        >
          {title}
        </TitleTag>
        {lead ? (
          <p
            className={cn(typeClass('caption'), 'm-0 text-pretty text-brand-lavender')}
            style={plain}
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
  );
}

const darkTile =
  'relative overflow-hidden rounded-xl bg-brand-black text-brand-ghost ring-1 ring-brand-ghost/10 ring-inset';

function BentoView({ intro, headline, emblem: Emblem, art, note, modules }: LoginPromoBentoSlide) {
  const HeadlineTag = intro ? 'p' : 'h2';
  const line = cn(typeClass('title'), 'm-0 whitespace-pre-line text-balance');

  return (
    <div className="mt-auto grid aspect-[1.5/1] w-full shrink-0 grid-cols-3 grid-rows-[1fr_1fr] gap-2">
      <div className={cn(darkTile, 'col-span-2 flex items-end p-5')}>
        <HeadlineTag className={line} style={heavy}>
          {headline}
        </HeadlineTag>
      </div>
      <div className="flex items-center justify-center rounded-xl bg-brand-soft text-brand-black">
        <span aria-hidden className="flex">
          <Emblem size={48} />
        </span>
      </div>
      <div className="flex items-end rounded-xl bg-brand-ghost p-4 text-brand-black ring-1 ring-brand-black/10 ring-inset">
        <p className={cn(typeClass('subtitle'), 'm-0 text-balance')} style={strong}>
          {note}
        </p>
      </div>
      <div className={darkTile}>
        <img
          src={art.src}
          alt={art.alt ?? ''}
          className="absolute inset-0 size-full object-cover object-[72%_center]"
        />
      </div>
      <ul className={cn(darkTile, 'm-0 flex list-none flex-col justify-center gap-1 p-4 pb-7')}>
        {modules.map(({ icon: Icon, title }) => (
          <li key={title} className="flex min-w-0 items-center gap-2">
            <span aria-hidden className="flex text-brand-soft">
              <Icon size={14} />
            </span>
            <span className={cn(typeClass('caption'), 'truncate')} style={plain}>
              {title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatementView({ title, lead, points }: LoginPromoStatementSlide) {
  return (
    <div className="my-auto flex max-w-2xl flex-col gap-8 text-foreground dark:text-brand-ghost">
      <div className="flex flex-col gap-3">
        <h2
          className={cn(typeClass('display'), 'm-0 whitespace-pre-line text-balance')}
          style={heavy}
        >
          {title}
        </h2>
        {lead ? (
          <p
            className={cn(typeClass('subtitle'), 'm-0 text-pretty text-muted-foreground')}
            style={plain}
          >
            {lead}
          </p>
        ) : null}
      </div>
      <ul className="m-0 flex list-none flex-col p-0">
        {points.map(({ icon: Icon, title: name, detail }) => (
          <li key={name} className="flex gap-4 border-t border-border py-4">
            <span aria-hidden className="flex pt-0.5 text-brand-soft">
              <Icon size={22} />
            </span>
            <div className="flex flex-col gap-1">
              <span className={typeClass('title')} style={strong}>
                {name}
              </span>
              <span className={cn(typeClass('body'), 'text-muted-foreground')} style={plain}>
                {detail}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepsView({ steps }: LoginPromoStepsSlide) {
  return (
    <ol className="m-0 mt-auto flex w-full list-none flex-col p-0 text-foreground dark:text-brand-ghost">
      {steps.map(({ icon: Icon, title, detail }, position) => (
        <li key={title} className="flex flex-col">
          {/* The thread from the step above. */}
          {position > 0 ? <span aria-hidden className="ml-9 h-4 w-px bg-brand-soft" /> : null}
          <div className="flex items-center gap-4 rounded-xl border border-border bg-background p-4">
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-black"
            >
              <Icon size={20} />
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className={typeClass('subtitle')} style={strong}>
                {title}
              </span>
              <span className={cn(typeClass('caption'), 'text-muted-foreground')} style={plain}>
                {detail}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function View(slide: LoginPromoSlide) {
  switch (slide.kind) {
    case 'banner':
      return <BannerView {...slide} />;
    case 'bento':
      return <BentoView {...slide} />;
    case 'statement':
      return <StatementView {...slide} />;
    case 'steps':
      return <StepsView {...slide} />;
  }
}

function Slide(slide: LoginPromoSlide) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-6">
      {slide.kind !== 'statement' && slide.intro ? <IntroBlock {...slide.intro} /> : null}
      <View {...slide} />
    </div>
  );
}

/**
 * The product's own advert on the brand side of the login, played as a
 * carousel. Each view has a shape of its own: a wide banner, a bento, words
 * alone or a process in steps, and the whole side changes with it. The dots
 * move it on their own and by click; the pointer or the keyboard focus over
 * it holds it, and reduced motion keeps it still.
 */
export function LoginPromoBanner({ slides, className }: LoginPromo & { className?: string }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const current = index < slides.length ? index : 0;
  const carousel = slides.length > 1;
  const shown = slides[current];
  const dark = shown !== undefined && DARK_CORNER.has(shown.kind);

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
          // The list never reorders, so the position names the view.
          key={position}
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
          className={cn('absolute right-3 bottom-2 z-10', dark && 'text-brand-ghost')}
          style={dark ? LIGHT_INK : undefined}
        />
      ) : null}
    </div>
  );
}
