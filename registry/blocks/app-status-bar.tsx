import type { ReactNode } from 'react';
import { Activity, Building2, LayoutGrid, User } from 'lucide-react';
import { DigitPopIn } from '#components/ui/digit-pop-in';
import { UiLink } from '#registry/default/lib/ui-link';
import { typeClass } from '#lib/size-context';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// AppStatusBar is the 22px strip at the foot of an app shell: the workspace,
// the module, who is signed in, the environment, the backend's health and the
// running version, each in its own hoverable segment.
//
// It only paints. Every value arrives as a prop, so the app keeps the part
// that is its own — reading the session, polling health, mapping a route to a
// label — in a thin wrapper of its own and shares the drawing, not the wiring.
//
// `variant` picks what the left side says: "login" names the product and the
// module (there is no route or user yet), "app" names the route and the user,
// with the workspace in a column that lines up with the sidebar.
// ---------------------------------------------------------------------------
/** The strip's height. The component reads it through the
 *  `--app-status-bar-height` custom property, so a shell can reserve the room
 *  for it before the bar mounts. */
export const APP_STATUS_BAR_HEIGHT_PX = 22;

/** Sets the custom property above. Spread on the element that has to leave
 *  room for the bar (a login screen sizing itself to the viewport minus it). */
export const appStatusBarHeightStyle = {
  '--app-status-bar-height': `${APP_STATUS_BAR_HEIGHT_PX}px`,
} as Record<'--app-status-bar-height', string>;

export type AppStatusBarHealthState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ok'; timestamp?: string };

export type AppStatusBarProps = {
  className?: string;
  /** `login` names the product and the module; `app` names the route, the
   *  user and the workspace. @default "app" */
  variant?: 'app' | 'login';
  productName?: string;
  moduleLabel?: string;
  routeLabel?: string;
  userLabel?: string | null;
  tenantName?: string | null;
  sidebarCollapsed?: boolean;
  privacyTo?: string;
  privacyLabel?: string;
  environmentLabel: string;
  health?: AppStatusBarHealthState;
  version: string;
};

const statusBarRootClass = cn(
  'flex h-[var(--app-status-bar-height,22px)] shrink-0 items-stretch justify-between',
  'overflow-hidden border-t border-border bg-surface-2 text-muted-foreground select-none',
  typeClass('micro'),
);

const statusSegmentClass =
  'inline-flex h-full items-center gap-1.5 px-2.5 transition-colors duration-80 hover:bg-hover hover:text-foreground';

const statusIconClass = 'size-3 shrink-0 text-muted-foreground';

const tenantColumnClass =
  'flex h-full shrink-0 items-center gap-1.5 border-r border-border px-2.5 transition-[width] duration-200 ease-linear hover:bg-hover';

/** Hidden below `md`: on a narrow screen the right-hand group no longer
 * fits whole, and health is the segment a glance can most afford to lose. */
const healthSegmentResponsiveClass = 'hidden md:inline-flex';

function StatusSegment({
  children,
  title,
  className,
  accent,
}: {
  children: ReactNode;
  title?: string;
  className?: string;
  accent?: boolean;
}) {
  return (
    <span title={title} className={cn(statusSegmentClass, accent && 'text-foreground', className)}>
      {children}
    </span>
  );
}

function TenantStatusColumn({ name, collapsed }: { name: string; collapsed: boolean }) {
  return (
    <div
      title={`Empresa: ${name}`}
      className={cn(
        tenantColumnClass,
        'hidden min-w-0 md:flex',
        collapsed
          ? 'w-(--sidebar-width-icon) justify-center !px-0'
          : 'w-(--sidebar-width) justify-center text-center',
      )}
    >
      <Building2 className={statusIconClass} aria-hidden />
      <span className={cn('min-w-0 truncate', collapsed && 'sr-only')}>{name}</span>
    </div>
  );
}

function HealthSegment({ health }: { health: AppStatusBarHealthState }) {
  if (health.status === 'loading') {
    return (
      <StatusSegment
        title="Verificando estado del sistema"
        className={healthSegmentResponsiveClass}
      >
        <span>Verificando estado del sistema…</span>
      </StatusSegment>
    );
  }

  if (health.status === 'error') {
    return (
      <StatusSegment
        title="No se pudo verificar el estado del sistema"
        className={cn('text-destructive', healthSegmentResponsiveClass)}
      >
        <span>No se pudo verificar el estado del sistema</span>
      </StatusSegment>
    );
  }

  const label = health.timestamp ? `Sistema operativo · ${health.timestamp}` : 'Sistema operativo';

  return (
    <StatusSegment
      title={label}
      className={cn('text-[var(--success)]', healthSegmentResponsiveClass)}
    >
      <span>{label}</span>
    </StatusSegment>
  );
}

function LoginContext({ productName, moduleLabel }: { productName: string; moduleLabel: string }) {
  return (
    <>
      <StatusSegment title={productName}>
        <Activity className={statusIconClass} aria-hidden />
        <span className="text-foreground">{productName}</span>
      </StatusSegment>
      {moduleLabel ? (
        <StatusSegment title={moduleLabel} accent>
          <span>{moduleLabel}</span>
        </StatusSegment>
      ) : null}
    </>
  );
}

function AppContext({ routeLabel, userLabel }: { routeLabel?: string; userLabel?: string | null }) {
  return (
    <>
      {routeLabel ? (
        <StatusSegment title={`Módulo: ${routeLabel}`} accent>
          <LayoutGrid className={statusIconClass} aria-hidden />
          <span className="max-w-[12rem] truncate">{routeLabel}</span>
        </StatusSegment>
      ) : null}
      {userLabel ? (
        <StatusSegment title={`Usuario: ${userLabel}`}>
          <User className={statusIconClass} aria-hidden />
          <span className="max-w-[10rem] truncate">{userLabel}</span>
        </StatusSegment>
      ) : null}
    </>
  );
}

export function AppStatusBar({
  variant = 'app',
  productName = '',
  moduleLabel = '',
  routeLabel,
  userLabel,
  tenantName,
  sidebarCollapsed = false,
  privacyTo,
  privacyLabel = 'Política de datos',
  environmentLabel,
  health,
  version,
  className,
}: AppStatusBarProps) {
  return (
    <footer
      role="contentinfo"
      aria-label="Barra de estado"
      className={cn(statusBarRootClass, className)}
    >
      {variant === 'app' && tenantName ? (
        <TenantStatusColumn name={tenantName} collapsed={sidebarCollapsed} />
      ) : null}

      <div className="flex min-w-0 flex-1 items-stretch justify-between overflow-hidden">
        <div className="flex min-w-0 items-stretch overflow-hidden">
          {variant === 'login' ? (
            <LoginContext productName={productName} moduleLabel={moduleLabel} />
          ) : (
            <AppContext routeLabel={routeLabel} userLabel={userLabel} />
          )}
        </div>

        <div className="flex shrink-0 items-stretch">
          {privacyTo ? (
            <UiLink
              to={privacyTo}
              title={privacyLabel}
              className={cn(statusSegmentClass, 'hidden sm:inline-flex')}
            >
              <span>{privacyLabel}</span>
            </UiLink>
          ) : null}
          <StatusSegment title={`Entorno: ${environmentLabel}`} accent>
            <span>{environmentLabel}</span>
          </StatusSegment>
          {health ? <HealthSegment health={health} /> : null}
          <StatusSegment title={`Versión ${version}`}>
            <DigitPopIn text={`v${version}`} />
          </StatusSegment>
        </div>
      </div>
    </footer>
  );
}
