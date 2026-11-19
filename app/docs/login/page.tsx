import { LoginPage } from '#components/auth/login-page';
import { BrandIntro } from '#registry/blocks/auth/brand-intro';
import { ChangelogTimeline, type ChangelogUpdate } from '#registry/blocks/auth/changelog-timeline';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { DocPage, DocSection } from '#lib/docs/DocPage';

const FRAME = 'h-[640px]';

const pageCode = `import { LoginPage } from "@/components/auth/login-page";

export default function Page() {
  return <LoginPage />;
}`;

const panelCode = `import { LoginPage } from "@/components/auth/login-page";
import { BrandIntro } from "@/components/auth/brand-intro";
import { ChangelogTimeline } from "@/components/auth/changelog-timeline";

const updates = [
  { version: "2.4", date: "Nov 12", title: "Faster search", summary: "Results now stream as you type." },
  { version: "2.3", date: "Oct 28", title: "Dark mode", summary: "Follows the system by default." },
];

<LoginPage
  panel={
    <div className="flex h-full min-h-0 flex-col gap-8">
      <BrandIntro title="Acme" description="Everything your team ships, in one place." />
      <ChangelogTimeline updates={updates} className="min-h-0 flex-1" />
    </div>
  }
/>`;

const demoUpdates: ChangelogUpdate[] = [
  {
    version: '2.4',
    date: 'Nov 12',
    title: 'Faster search',
    summary: 'Results now stream as you type instead of waiting for the full query.',
  },
  {
    version: '2.3',
    date: 'Oct 28',
    title: 'Dark mode',
    summary: 'Follows the system theme by default, with a manual override in Settings.',
  },
];

export default function LoginDoc() {
  return (
    <DocPage
      title="Login"
      slug="login"
      description="A sign-in screen: email, password, remember me, and a link to create an account."
    >
      <DocSection title="The page">
        <p className="text-site-body text-muted-foreground">
          One install fills the screen. Sign in checks the email and the password, and a message
          sits under the field that needs it. Create an account opens Register. In this preview
          that link goes to the Register doc. The installed page uses <code>/register</code>.
        </p>
        <ComponentPreview code={pageCode} padding="none" minHeightClass={FRAME} align="top">
          <div className={`flex w-full ${FRAME}`}>
            <LoginPage className="h-full min-h-0" registerHref="/docs/register" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Composing a branded panel">
        <p className="text-site-body text-muted-foreground">
          The quiet panel&rsquo;s default letter mark and one line are a starting point.{' '}
          <code>panel</code> replaces it with anything — here, BrandIntro over a
          ChangelogTimeline, both separate blocks you can use on their own.
        </p>
        <ComponentPreview code={panelCode} padding="none" minHeightClass={FRAME} align="top">
          <div className={`flex w-full ${FRAME}`}>
            <LoginPage
              className="h-full min-h-0"
              registerHref="/docs/register"
              panel={
                <div className="flex h-full min-h-0 flex-col gap-8">
                  <BrandIntro
                    eyebrow="Acme Inc"
                    title="Acme"
                    description="Everything your team ships, in one place."
                  />
                  <ChangelogTimeline updates={demoUpdates} className="min-h-0 flex-1" />
                </div>
              }
            />
          </div>
        </ComponentPreview>
      </DocSection>
    </DocPage>
  );
}
