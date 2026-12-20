import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { routes } from '../../app.routes';
import { ContentService } from './content.service';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  let router: Router;
  let language: LanguageService;
  let content: ContentService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter(routes)],
    });
    router = TestBed.inject(Router);
    language = TestBed.inject(LanguageService);
    content = TestBed.inject(ContentService);
  });

  it('uses French as the default language and exposes French content', () => {
    expect(language.language()).toBe('fr');
    expect(content.content().navigation.home).toBe('Accueil');
  });

  it('switches language while preserving the current page and html lang', async () => {
    await router.navigateByUrl('/fr/portfolio');
    await language.switchTo('en');

    expect(language.language()).toBe('en');
    expect(router.url).toBe('/en/portfolio');
    expect(content.content().portfolio.eyebrow).toBe('Portfolio');
    expect(document.documentElement.lang).toBe('en');

    await router.navigateByUrl('/en/author');
    await language.switchTo('fr');

    expect(router.url).toBe('/fr/author');
    expect(language.language()).toBe('fr');
    expect(document.documentElement.lang).toBe('fr');
  });

  it('redirects the root and legacy paths to French routes', async () => {
    await router.navigateByUrl('/');
    expect(router.url).toBe('/fr');

    await router.navigateByUrl('/portfolio');
    expect(router.url).toBe('/fr/portfolio');
  });
});
