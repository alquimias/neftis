import { useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import { AuthLoadingState } from '#registry/default/page-transition-loader';

import { EmptyState } from '#components/ui/empty-state';

import { Button } from '#components/ui/button';

import { Checkbox } from '#registry/blocks/form-fields';

import { InputField, InputGroup } from '#registry/blocks/form-fields';

import { BrandIntro } from '#components/auth/brand-intro';
import type { ChangelogUpdate } from '#components/auth/changelog-timeline';

import { AuthScreenFrame } from './auth-screen-frame';
import type { LoginPromo } from './promo-banner';

export type LoginBrand = {
  logoSrc?: string;
  logoAlt?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
};

const DEFAULT_BRAND = {
  eyebrow: 'SG-SST',
  title: 'BYTE',
  description:
    'Centraliza la gestión de Seguridad y Salud en el Trabajo: trabajadores, peligros, accidentes, capacitaciones, EPP e informes con trazabilidad y cumplimiento normativo.',
};

export type LoginScreenAuthenticated = {
  title: string;
  description: string;
  actionLabel: string;
  actionTo: string;
};

export type LoginScreenProps = {
  brand?: LoginBrand;
  showPassword?: boolean;
  submitAriaLabel?: string;
  onSubmit: (values: { email: string; password: string }) => void | Promise<void>;
  pending?: { title: string; description: string } | null;
  authenticated?: LoginScreenAuthenticated | null;
  updates?: ChangelogUpdate[];
  /** The product's advert. Given, the brand side gets a Producto /
   *  Novedades switch next to the toolbar and opens on the advert;
   *  omitted, it shows the release timeline alone. */
  promo?: LoginPromo;
  toolbar?: ReactNode;
  /** Se pinta bajo el boton de envio: el enlace de contrasena olvidada en el
   *  modo de autenticacion nativo. */
  formFooter?: ReactNode;
  footer?: ReactNode;
  /** The edge the form comes in from and leaves through when the login
   *  swaps with the screen next to it inside AuthScreenSwap. */
  formEdge?: 'top' | 'bottom';
  style?: CSSProperties;
};

function validateLoginEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return 'Ingresa tu correo electrónico';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Ingresa un correo electrónico válido';
  }
  return undefined;
}

export function LoginScreen({
  brand,
  showPassword = false,
  submitAriaLabel,
  onSubmit,
  pending = null,
  authenticated = null,
  updates = [],
  promo,
  toolbar,
  formFooter,
  footer,
  formEdge,
  style,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);

  const busy =
    pending ??
    (submitting
      ? {
          title: 'Conectando...',
          description: showPassword
            ? 'Comprobando tus credenciales'
            : 'Redirigiendo al proveedor de identidad',
        }
      : null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextEmailError = validateLoginEmail(email);
    if (nextEmailError) {
      setEmailError(nextEmailError);
      return;
    }
    if (showPassword && !password) {
      setPasswordError('Ingresa tu contraseña');
      return;
    }
    setEmailError(undefined);
    setPasswordError(undefined);
    setSubmitting(true);
    try {
      await onSubmit({ email: email.trim(), password });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'No se pudo iniciar sesión. Intenta de nuevo.';
      if (showPassword) setPasswordError(message);
      else setEmailError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const renderFormContent = () => {
    if (busy) {
      return <AuthLoadingState title={busy.title} description={busy.description} />;
    }

    if (authenticated) {
      return (
        <EmptyState
          title={authenticated.title}
          description={authenticated.description}
          action={{ label: authenticated.actionLabel, to: authenticated.actionTo }}
        />
      );
    }

    return (
      <div className="mx-auto w-full max-w-lg">
        <BrandIntro
          tone="brand"
          as="h1"
          eyebrow={brand?.eyebrow ?? DEFAULT_BRAND.eyebrow}
          title={brand?.title ?? DEFAULT_BRAND.title}
          description={brand?.description ?? DEFAULT_BRAND.description}
          className="mb-8 w-full max-w-xl"
        />

        <form onSubmit={(event) => void handleSubmit(event)} className="login-form space-y-4">
          <InputGroup className="w-full gap-4">
            <InputField
              id="login-username"
              label="Correo electrónico"
              icon={Mail}
              type="email"
              value={email}
              onChange={(value) => {
                setEmail(value);
                if (emailError) setEmailError(undefined);
              }}
              error={emailError}
              placeholder="Ingresa tu correo electrónico"
              autoComplete="username"
            />
            {showPassword ? (
              <InputField
                id="login-password"
                label="Contraseña"
                icon={Lock}
                type="password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(value) => {
                  setPassword(value);
                  if (passwordError) setPasswordError(undefined);
                }}
                error={passwordError}
                autoComplete="current-password"
              />
            ) : null}
          </InputGroup>

          <Checkbox
            id="remember"
            defaultChecked
            label="Recordarme"
            labelClassName="text-xs font-semibold"
            fieldClassName="py-1"
          />

          <Button
            type="submit"
            variant="primary"
            size="default"
            trailingIcon={ArrowRight}
            aria-label={submitAriaLabel}
            className="w-full"
          >
            Iniciar sesión
          </Button>

          {formFooter}
        </form>
      </div>
    );
  };

  return (
    <AuthScreenFrame
      formEdge={formEdge}
      updates={updates}
      promo={promo}
      toolbar={toolbar}
      footer={footer}
      style={style}
    >
      {renderFormContent()}
    </AuthScreenFrame>
  );
}
