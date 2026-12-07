import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  ...['fr', 'fr/about', 'fr/skills', 'fr/portfolio', 'fr/author', 'en', 'en/about', 'en/skills', 'en/portfolio', 'en/author']
    .map((path) => ({ path, renderMode: RenderMode.Prerender as const })),
];
