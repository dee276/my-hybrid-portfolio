import { serverRoutes } from './app.routes.server';

describe('serverRoutes', () => {
  it('configures all ten canonical localized prerender paths', () => {
    expect(serverRoutes.map((route) => route.path)).toEqual([
      'fr', 'fr/about', 'fr/skills', 'fr/portfolio', 'fr/author',
      'en', 'en/about', 'en/skills', 'en/portfolio', 'en/author',
    ]);
  });
});
