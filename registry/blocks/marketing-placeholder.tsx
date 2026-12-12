import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// A tile that says, out loud, that the real thing is not here yet: a client
// logo nobody has cleared, a price nobody has set, a testimonial waiting on
// its author.
//
// It exists so the page can ship honest. The alternative on a pre-launch
// landing is an invented logo or a made-up number, and both are worse than
// an empty frame: one is a lie the team has to remember to remove, and the
// other sets a price the sales call then has to walk back.
//
// So it is loud on purpose. The border is dashed, the ground is hatched, the
// label is monospaced and tracked open, and it says PLACEHOLDER in the
// label itself. Nobody ships this by accident, and a reviewer scanning the
// page finds every one of them in a glance.
// ---------------------------------------------------------------------------

export interface MarketingPlaceholderProps {
  /** What is missing. Written as a tag, ending in PLACEHOLDER:
   *  "LOGO · PLACEHOLDER", "COP · PLACEHOLDER". */
  label: string;
  className?: string;
  /** Shape. `tile` is the 44px cell a logo would fill. `tag` is the inline
   *  chip that marks a price or a quote as unconfirmed. @default "tile" */
  variant?: 'tile' | 'tag';
}

export function MarketingPlaceholder({
  label,
  className,
  variant = 'tile',
}: MarketingPlaceholderProps) {
  if (variant === 'tag') {
    return (
      <span
        className={cn(
          marketingType('mono-sm'), 'inline-flex self-start rounded-[4px] px-1.5 py-1',
          'border border-dashed border-marketing-line-strong text-marketing-faint',
          className,
        )}
        style={{ fontVariationSettings: fontWeights.normal }}
      >
        {label}
      </span>
    );
  }
  return (
    <div
      className={cn(
        marketingType('mono-sm'), 'marketing-hatch grid h-11 place-items-center rounded-marketing-control',
        'border border-dashed border-marketing-line-strong text-marketing-faint',
        className,
      )}
      style={{ fontVariationSettings: fontWeights.normal }}
    >
      {label}
    </div>
  );
}
