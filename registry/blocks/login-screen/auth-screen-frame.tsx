'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import { History, LayoutGrid } from 'lucide-react';
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react';

import { Tabs, TabsItem, TabsPanel } from '#components/ui/tabs';
import { spring } from '#lib/springs';
import { cn } from '#lib/utils';

import { ChangelogTimeline, type ChangelogUpdate } from '#components/auth/changelog-timeline';

import { LoginPromoBanner, type LoginPromo } from './promo-banner';
import { SparkleIcon } from './sparkle-icon';

/** The two views of the brand side, in tab order. The switch shows only
 *  the icons; the labels are the tabs' accessible names and tooltips. */
const ASIDE_VIEWS = [
  { id: 'promo', label: 'Producto', icon: LayoutGrid },
  { id: 'changelog', label: 'Novedades', icon: History },
] as const;

const ASIDE_TABS_ID = 'login-aside';

export type AuthScreenFrameProps = {
  /** The form side: the form and whatever states replace it. */
  children: ReactNode;
  /** Which side the brand takes from `lg` up. Default right, as on the
   *  login; a screen next to it (sign up) can mirror it. */
  brandSide?: 'left' | 'right';
  /** The edge the form comes in from and leaves through when this screen
   *  swaps with its neighbour inside AuthScreenSwap. Given, the brand side
   *  also slides to its place on the incoming screen. Omitted, nothing
   *  moves on mount. */
  formEdge?: 'top' | 'bottom';
  updates?: ChangelogUpdate[];
  /** The product's advert. Given, the brand side gets a Producto /
   *  Novedades switch and opens on the advert; omitted, it shows the
   *  release timeline alone. */
  promo?: LoginPromo;
  toolbar?: ReactNode;
  footer?: ReactNode;
  style?: CSSProperties;
};

/** The two-sided page behind the account screens: the form on one side and,
 *  from `lg` up, the brand side with the advert and the release notes. */
export function AuthScreenFrame({
  children,
  brandSide = 'right',
  formEdge,
  updates = [],
  promo,
  toolbar,
  footer,
  style,
}: AuthScreenFrameProps) {
  const [asideIndex, setAsideIndex] = useState(0);
  const brandLeft = brandSide === 'left';
  const isPresent = useIsPresent();
  const reduceMotion = useReducedMotion();
  const swaps = formEdge !== undefined;
  // The form travels its own height, so it starts and ends off the screen.
  // With reduced motion it fades in place instead.
  const offScreen = reduceMotion
    ? { opacity: 0 }
    : { y: formEdge === 'top' ? '-100%' : '100%' };
  const viewSwitchTabs = (
    <Tabs
      selectedIndex={asideIndex}
      onSelect={setAsideIndex}
      idPrefix={ASIDE_TABS_ID}
      size="compact"
      iconOnly
      aria-label="Contenido del panel"
    >
      {ASIDE_VIEWS.map((view, index) => (
        <TabsItem key={view.id} index={index} label={view.label} icon={view.icon} />
      ))}
    </Tabs>
  );
  // On a swap the switch rides with the brand side to its new corner.
  const viewSwitch = swaps ? (
    <motion.div layoutId="auth-screen-view-switch" transition={spring.slow}>
      {viewSwitchTabs}
    </motion.div>
  ) : (
    viewSwitchTabs
  );

  const changelog = (
    <ChangelogTimeline
      tone="brand"
      updates={updates}
      subheading={
        <>
          <SparkleIcon />
          Funcionalidades y mejoras
        </>
      }
      className="h-full"
    />
  );

  return (
    <div
      className={cn(
        'flex h-[calc(100svh-var(--app-status-bar-height,0px))] max-h-[calc(100svh-var(--app-status-bar-height,0px))] w-full flex-col overflow-hidden bg-[#F3F3F5] dark:bg-background',
        // The leaving screen lies over the incoming one until its form is
        // gone, so it drops its page fill and lets clicks through.
        !isPresent && 'pointer-events-none bg-transparent dark:bg-transparent',
      )}
      style={{
        ...style,
        fontFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div
        className={cn(
          'relative flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto lg:overflow-hidden',
          brandLeft ? 'lg:flex-row-reverse' : 'lg:flex-row',
        )}
      >
        {/* The page's glow sits in the corner the brand side opens from:
            top right with the brand on the right, bottom left with it on the
            left, turned half a turn so it mirrors. On a swap it slides
            between the corners with the brand side. */}
        <motion.div
          aria-hidden
          layoutId={swaps ? 'auth-screen-glow' : undefined}
          transition={spring.slow}
          className={cn(
            'pointer-events-none absolute hidden size-[500px] lg:block',
            brandLeft ? '-bottom-10 -left-10' : '-top-10 -right-10',
          )}
        >
          <div
            className={cn(
              'absolute inset-0 rounded-full from-brand-soft/35 via-brand-peri/15 to-transparent opacity-70 blur-3xl dark:hidden',
              brandLeft ? 'bg-gradient-to-tl' : 'bg-gradient-to-br',
            )}
          />
          <div
            className="absolute inset-0 hidden rounded-full opacity-30 blur-3xl dark:block"
            style={{
              backgroundImage: `linear-gradient(${brandLeft ? '315deg' : '135deg'}, rgba(255,255,255,0.4) 0%, rgba(147,149,211,0.2) 20%, transparent 60%)`,
            }}
          />
          <div
            className={cn(
              'absolute size-80 rounded-full bg-brand-soft/15 blur-3xl dark:bg-white/[0.04]',
              brandLeft ? 'bottom-10 left-10' : 'top-10 right-10',
            )}
          />
        </motion.div>

        {/* The view switch belongs to the brand side and the toolbar to the
            page's right edge, so with the brand on the left they sit apart. */}
        {promo && brandLeft ? (
          <div className="absolute top-4 left-4 z-20 hidden md:top-6 md:left-6 lg:block">
            {viewSwitch}
          </div>
        ) : null}
        {toolbar || (promo && !brandLeft) ? (
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2 md:top-6 md:right-6">
            {/* The brand side only exists from lg up, so its switch does too. */}
            {promo && !brandLeft ? <div className="hidden lg:block">{viewSwitch}</div> : null}
            {toolbar}
          </div>
        ) : null}

        {/* The form is the largest thing that moves, so it takes the slow
            spring in and the slow exit out. */}
        <motion.div
          className="relative flex min-h-0 flex-1 justify-center overflow-y-auto p-4 md:p-8 lg:w-[44%] lg:shrink-0 lg:flex-none"
          initial={swaps ? offScreen : false}
          animate={{ opacity: 1, y: 0 }}
          exit={swaps ? { ...offScreen, transition: spring.slow.exit } : undefined}
          transition={spring.slow}
        >
          {/* Auto margins center it and, unlike items-center, leave the top
              reachable when the form is taller than the screen. */}
          <div className="my-auto w-full max-w-lg px-4 py-6 md:px-8">{children}</div>
        </motion.div>

        {/* On a swap the brand side keeps one identity across both screens,
            so it slides from its old side to its new one. */}
        <motion.div
          layoutId={swaps ? 'auth-screen-brand' : undefined}
          transition={spring.slow}
          className="relative hidden min-h-0 flex-1 flex-col overflow-hidden lg:flex lg:w-[56%]"
        >
          {/* No fill of its own: the page color runs under both sides, and
              the glow behind them belongs to the page. */}
          <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden p-6 text-foreground md:p-8 lg:p-10 dark:text-white">
            {promo ? (
              <div className="relative z-10 flex min-h-0 flex-1 flex-col pt-10">
                {ASIDE_VIEWS.map((view, index) => (
                  <TabsPanel
                    key={view.id}
                    index={index}
                    selectedIndex={asideIndex}
                    idPrefix={ASIDE_TABS_ID}
                    className="flex min-h-0 flex-1 flex-col"
                  >
                    {/* TabsPanel mounts only the selected view, so the swap
                        is an entrance alone: the outgoing view leaves at
                        once and the incoming one rises in on the slow
                        spring, the tier for a panel this size. */}
                    <motion.div
                      className="flex h-full min-h-0 flex-1 flex-col"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={spring.slow}
                    >
                      {view.id === 'promo' ? (
                        <LoginPromoBanner {...promo} />
                      ) : (
                        changelog
                      )}
                    </motion.div>
                  </TabsPanel>
                ))}
              </div>
            ) : (
              <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                {changelog}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {footer}
    </div>
  );
}

export type AuthScreenSwapProps = {
  /** Names the screen on show, such as its route. A new key swaps it. */
  screenKey: string;
  /** The screen, built on AuthScreenFrame with formEdge set. */
  children: ReactNode;
};

/** Swaps two AuthScreenFrame screens in place. The leaving screen stays on
 *  top, out of the flow, while its form slides off through its formEdge;
 *  the incoming form slides in through its own, and the brand side slides
 *  across between the two. The first screen shows without motion. */
export function AuthScreenSwap({ screenKey, children }: AuthScreenSwapProps) {
  return (
    <div className="relative w-full">
      <AnimatePresence mode="popLayout" initial={false}>
        <div key={screenKey} className="w-full">
          {children}
        </div>
      </AnimatePresence>
    </div>
  );
}
