'use client';

import { motion } from 'motion/react';
import type { IconComponent } from '#lib/icon-context';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';
import { spring } from '#lib/springs';
import { cn } from '#lib/utils';

export type LoginPromoHighlight = {
  icon?: IconComponent;
  title: string;
};

export type LoginPromoPhoto = {
  src: string;
  alt: string;
};

/** A card of the product as it looks in use: a status, a record, its
 *  fields. */
export type LoginPromoShowcase = {
  status: string;
  title: string;
  fields: { label: string; value: string }[];
};

export type LoginPromo = {
  /** The text above the bento: the promise in a heading and, under it, what
   *  backs it. */
  intro?: { title: string; lead?: string };
  /** The headline of the big dark tile; a line break splits it in two. */
  headline: string;
  /** The brand's name, set large in the bottom-left tile. */
  wordmark: string;
  /** The emblem on the accent tile. */
  logoSrc?: string;
  logoAlt?: string;
  /** The two short lines of the light tiles, left then right. */
  taglines: [string, string];
  /** The modules listed on the top-right tile when it has no photo. */
  highlights?: LoginPromoHighlight[];
  /** The line of the headline tile's chart, any scale: it is normalised. */
  trend?: number[];
  /** Up to two photos: the top-right tile, then the bottom-right one. A
   *  missing photo leaves a picture of the product in its place. */
  photos?: [LoginPromoPhoto?, LoginPromoPhoto?];
  /** Fills the bottom-right tile when it has no photo: a card of the
   *  product, set in the product's own type. */
  showcase?: LoginPromoShowcase;
};

const DEFAULT_TREND = [22, 30, 26, 44, 36, 52, 40, 58, 50, 66];

// The tile palette is the login's own brand palette, fixed in both themes
// like the reference it follows: a black, an accent, two light grounds. The
// panel behind it swaps with the theme, so on the dark panel the black tiles
// take a hairline to stay separate from it.
const tile = 'relative overflow-hidden rounded-xl';
const darkTile = cn(tile, 'bg-brand-black text-white ring-1 ring-white/10 ring-inset');
const lightTile = cn(tile, 'bg-brand-ghost text-brand-black ring-1 ring-brand-black/10 ring-inset');
const greyTile = cn(
  tile,
  'bg-[color-mix(in_oklab,var(--brand-lavender)_28%,var(--brand-ghost))] text-brand-black',
);

/** An L-shaped corner mark, the frame language of the banner. */
function Corner({
  className,
  position,
}: {
  className?: string;
  position: 'tl' | 'tr' | 'bl' | 'br';
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute size-3.5 border-current',
        position === 'tl' && 'top-0 left-0 border-t-2 border-l-2',
        position === 'tr' && 'top-0 right-0 border-t-2 border-r-2',
        position === 'bl' && 'bottom-0 left-0 border-b-2 border-l-2',
        position === 'br' && 'right-0 bottom-0 border-r-2 border-b-2',
        className,
      )}
    />
  );
}

/** The pixel glyph: a square bracket drawn in a 5 x 5 grid of dots. */
function PixelGlyph({ className }: { className?: string }) {
  const on = new Set([0, 1, 3, 4, 5, 9, 15, 19, 20, 21, 23, 24, 12]);
  return (
    <span aria-hidden className={cn('grid grid-cols-5 gap-0.5', className)}>
      {Array.from({ length: 25 }, (_, index) => (
        <span
          key={index}
          className={cn('size-1.5', on.has(index) ? 'bg-current' : 'bg-transparent')}
        />
      ))}
    </span>
  );
}

function Sparkline({ values }: { values: number[] }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = 100 / (values.length - 1);
  const points = values.map((value, index) => ({
    x: index * step,
    y: 36 - ((value - min) / span) * 28,
  }));
  const path = points.map(({ x, y }, index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ');
  const marker = points[Math.floor(points.length * 0.55)] ?? points[0];

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="h-full w-full overflow-visible"
    >
      {Array.from({ length: 60 }, (_, index) => (
        <line
          key={index}
          x1={index * (100 / 59)}
          x2={index * (100 / 59)}
          y1={10}
          y2={34}
          className="stroke-white/10"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {marker ? (
        <line
          x1={marker.x}
          x2={marker.x}
          y1={0}
          y2={40}
          className="stroke-white/50"
          strokeDasharray="3 3"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
      <motion.path
        d={path}
        fill="none"
        className="stroke-brand-soft"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
        // A fade, not a pathLength draw: the dash pattern a draw relies on
        // is measured in user units, and the non-scaling stroke the
        // stretched viewBox needs measures it on screen, so a draw leaves
        // the line cut in pieces.
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={spring.slow}
      />
    </svg>
  );
}

function ShowcaseCard({ status, title, fields }: LoginPromoShowcase) {
  return (
    <div
      aria-hidden
      className="flex flex-col gap-2 rounded-t-lg border border-b-0 border-brand-black/10 bg-white p-3 text-brand-black shadow-lg"
    >
      <span
        className={cn(
          typeClass('micro'),
          'w-fit rounded-sm bg-brand-soft/20 px-1.5 py-0.5 text-brand-indigo',
        )}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {status}
      </span>
      <span
        className={cn(typeClass('caption'), 'line-clamp-2')}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {title}
      </span>
      <dl className="m-0 flex flex-col gap-1">
        {fields.map(({ label, value }) => (
          <div key={label} className="flex min-w-0 items-baseline justify-between gap-2">
            <dt className={cn(typeClass('micro'), 'shrink-0 text-brand-black/55')}>{label}</dt>
            <dd className={cn(typeClass('micro'), 'm-0 text-right')}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Photo({ photo }: { photo: LoginPromoPhoto }) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      className="absolute inset-0 size-full object-cover grayscale"
    />
  );
}

/**
 * The product's own advert on the brand side of the login: an optional
 * heading and lead, then a bento of six
 * tiles in a fixed palette (black, accent, two light grounds) framed by
 * corner marks. A headline over a chart, the emblem on the accent, the
 * modules, the wordmark and two short lines; photos are optional, and a
 * tile without one shows the product instead of a stock picture.
 */
export function LoginPromoBanner({
  intro,
  headline,
  wordmark,
  logoSrc,
  logoAlt = '',
  taglines,
  highlights = [],
  trend = DEFAULT_TREND,
  photos = [],
  showcase,
  className,
}: LoginPromo & { className?: string }) {
  const [topPhoto, bottomPhoto] = photos;
  // One heading per banner: the intro's when there is one, else the tile's.
  const HeadlineTag = intro ? 'p' : 'h2';
  const lineClass = cn(typeClass('title'), 'm-0 whitespace-pre-line text-balance');

  return (
    <div
      className={cn(
        'flex h-full min-h-0 flex-col justify-end gap-6 text-foreground dark:text-white',
        className,
      )}
    >
      {intro ? (
        <div className="flex max-w-2xl flex-col gap-2 px-3">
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
      <div className="relative w-full p-3">
        <Corner position="tl" />
        <Corner position="tr" className="text-brand-soft" />
        <Corner position="bl" className="text-brand-soft" />
        <Corner position="br" />

        <div className="grid aspect-[1.9/1] grid-cols-[1.3fr_1fr_1fr_1.25fr] grid-rows-2 gap-1.5">
          {/* Headline over a chart. */}
          <div className={cn(darkTile, 'col-span-2 flex flex-col justify-between p-5')}>
            <HeadlineTag
              className={lineClass}
              style={{ fontVariationSettings: fontWeights.normal }}
            >
              {headline}
            </HeadlineTag>
            <div className="h-[45%]">
              <Sparkline values={trend.length > 1 ? trend : DEFAULT_TREND} />
            </div>
          </div>

          {/* The emblem on the accent. */}
          <div className={cn(tile, 'flex items-center justify-center bg-brand-soft')}>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={logoAlt}
                className="size-14 rounded-lg object-cover ring-4 ring-brand-black"
              />
            ) : (
              <PixelGlyph className="scale-150 text-brand-black" />
            )}
          </div>

          {/* A photo, or the modules. */}
          <div className={cn(darkTile, 'flex flex-col justify-center gap-2.5 p-4')}>
            {topPhoto ? (
              <Photo photo={topPhoto} />
            ) : (
              highlights.slice(0, 4).map(({ icon: Icon, title }) => (
                <div
                  key={title}
                  className="flex items-center gap-2 border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                >
                  {Icon ? (
                    <span aria-hidden className="text-brand-soft">
                      <Icon size={14} />
                    </span>
                  ) : null}
                  <span
                    className={cn(typeClass('caption'), 'truncate text-white/80')}
                    style={{ fontVariationSettings: fontWeights.normal }}
                  >
                    {title}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* The wordmark, framed. */}
          <div
            className={cn(
              darkTile,
              'flex items-end p-4 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--brand-soft)_14%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--brand-soft)_14%,transparent)_1px,transparent_1px)] [background-size:20px_20px]',
            )}
          >
            <div className="relative px-2 py-1 text-brand-soft">
              <Corner position="tl" className="size-2.5" />
              <Corner position="br" className="size-2.5" />
              <span
                className={cn(typeClass('display'), 'block')}
                style={{ fontVariationSettings: fontWeights.bold }}
              >
                {wordmark}
              </span>
            </div>
          </div>

          {/* First line, with the glyph. */}
          <div className={cn(greyTile, 'flex flex-col justify-between p-4')}>
            <p className={lineClass} style={{ fontVariationSettings: fontWeights.normal }}>
              {taglines[0]}
            </p>
            <PixelGlyph className="self-end text-brand-black" />
          </div>

          {/* Second line, with a photo or the product. */}
          <div className={cn(lightTile, 'col-span-2 flex')}>
            <div className="relative flex w-1/2 items-end justify-center overflow-hidden">
              {bottomPhoto ? (
                <Photo photo={bottomPhoto} />
              ) : showcase ? (
                <div className="w-[86%] translate-y-2">
                  <ShowcaseCard {...showcase} />
                </div>
              ) : null}
            </div>
            <div className="relative flex w-1/2 flex-col justify-center p-4">
              <p className={lineClass} style={{ fontVariationSettings: fontWeights.normal }}>
                {taglines[1]}
              </p>
              {/* Scattered pixels, the reference's confetti. */}
              <span aria-hidden className="absolute top-4 left-2 size-2 bg-brand-black" />
              <span aria-hidden className="absolute right-6 bottom-6 size-2.5 bg-brand-black" />
              <span aria-hidden className="absolute right-3 top-1/3 size-1.5 bg-brand-soft" />
              <span aria-hidden className="absolute bottom-3 left-1/3 size-1.5 bg-brand-black" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
