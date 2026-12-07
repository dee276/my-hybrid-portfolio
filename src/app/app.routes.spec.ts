import { routes } from './app.routes';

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
});
