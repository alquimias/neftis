import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const pageTransitionLoaderProps: PropDef[] = [
  { name: 'className', type: 'string', description: 'Extra classes on the centering wrapper.' },
];

export const authLoadingStateProps: PropDef[] = [
  { name: 'title', type: 'string', description: 'Announced once via aria-live on the status region.' },
  { name: 'description', type: 'string', description: 'Optional supporting line under the title.' },
  { name: 'className', type: 'string', description: 'Extra classes on the wrapper.' },
];

export const apiReference: ApiTable[] = [
  { title: 'PageTransitionLoader', props: pageTransitionLoaderProps },
  { title: 'AuthLoadingState', props: authLoadingStateProps },
];
