import { routes } from './app.routes';
import { CONTENT } from './core/i18n/content';

describe('localized routes', () => {
  it('defines the ten canonical localized routes', () => {
    const canonical = routes
      .filter((route) => route.path === 'fr' || route.path === 'en')
      .flatMap((route) => (route.children ?? []).filter((child) => child.path !== '**').map((child) => `${route.path}/${child.path}`));

    expect(canonical).toEqual([
      'fr/', 'fr/about', 'fr/skills', 'fr/portfolio', 'fr/author',
      'en/', 'en/about', 'en/skills', 'en/portfolio', 'en/author',
    ]);
  });

  it('takes localized route titles from the central content dictionaries', () => {
    const fr = routes.find((route) => route.path === 'fr')?.children ?? [];
    const en = routes.find((route) => route.path === 'en')?.children ?? [];

    expect(fr.find((route) => route.path === 'portfolio')?.title).toBe(CONTENT.fr.pageTitles.portfolio);
    expect(en.find((route) => route.path === 'portfolio')?.title).toBe(CONTENT.en.pageTitles.portfolio);
  });
});
