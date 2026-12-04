import { locales, projects, type Locale, type ProjectSlug } from '../content/index.ts';

export type Route =
  | { page: 'home' }
  | { page: 'privacy' }
  | { page: '404' }
  | { page: 'project'; slug: ProjectSlug };

export const languageNames = { en: 'English', ru: 'Русский', kk: 'Қазақша' } satisfies Record<Locale, string>;
export const sectionIds = ['education','subjects','projects','stack','beyond','future','contact'] as const;

export function href(locale: Locale, route: Route = { page: 'home' }) {
  const prefix = locale === 'en' ? '' : `/${locale}`;
  if (route.page === 'home') return `${prefix}/`;
  if (route.page === 'project') return `${prefix}/projects/${route.slug}/`;
  if (route.page === '404') return locale === 'en' ? '/404.html' : `${prefix}/404/`;
  return `${prefix}/privacy/`;
}

export const entries = locales.flatMap((locale) => {
  const routes: Route[] = [
    { page: 'home' }, { page: 'privacy' }, { page: '404' },
    ...projects.map(({ slug }) => ({ page: 'project' as const, slug })),
  ];
  return routes.map((route) => ({ locale, route, path: href(locale, route) }));
});
