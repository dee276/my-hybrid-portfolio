import { PLATFORM_ID } from '@angular/core';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { routes } from '../../app.routes';
import { Theme } from '../i18n/i18n.model';
import { THEME_STORAGE_KEY, ThemeService } from './theme.service';

describe('ThemeService', () => {
  let systemDark = false;
  let systemChange: ((event: MediaQueryListEvent) => void) | undefined;

  beforeEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY);
    spyOn(window, 'matchMedia').and.callFake(() => ({
      matches: systemDark,
      media: '(prefers-color-scheme: dark)',
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => { systemChange = listener; },
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }) as MediaQueryList);
  });

  afterEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY);
    systemChange = undefined;
  });

  function createService(): ThemeService {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    return TestBed.inject(ThemeService);
  }

  it('uses a light system theme without a saved preference', () => {
    systemDark = false;
    const service = createService();
    expect(service.theme()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  it('uses a dark system theme without a saved preference', () => {
    systemDark = true;
    const service = createService();
    expect(service.theme()).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  it('restores and persists explicit light and dark choices', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    const service = createService();
    expect(service.theme()).toBe('light');
    service.setTheme('light');
    service.setTheme('dark');
    expect(service.theme()).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  it('restores a saved dark choice over the system preference', () => {
    systemDark = false;
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    const service = createService();
    expect(service.theme()).toBe('dark');
    expect(service.hasExplicitPreference()).toBeTrue();
  });

  it('restores an explicit light choice over a dark system preference', () => {
    systemDark = true;
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    const service = createService();

    expect(service.theme()).toBe('light');
    expect(service.hasExplicitPreference()).toBeTrue();
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  it('ignores invalid saved values', () => {
    systemDark = true;
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia');
    const service = createService();
    expect(service.theme()).toBe('dark');
    expect(service.hasExplicitPreference()).toBeFalse();
  });

  it('follows system changes only without an explicit preference', () => {
    const service = createService();
    systemChange?.({ matches: true } as MediaQueryListEvent);
    expect(service.theme()).toBe('dark');

    service.setTheme('light');
    systemChange?.({ matches: true } as MediaQueryListEvent);
    expect(service.theme()).toBe('light');
  });

  it('supports all FR/EN and light/dark combinations without changing the route', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideRouter(routes)] });
    const service = TestBed.inject(ThemeService);
    const router = TestBed.inject(Router);
    const combinations: Array<[string, Theme]> = [['fr', 'light'], ['fr', 'dark'], ['en', 'light'], ['en', 'dark']];

    for (const [language, theme] of combinations) {
      await router.navigateByUrl(`/${language}/portfolio`);
      service.setTheme(theme);
      expect(router.url).toBe(`/${language}/portfolio`);
      expect(service.theme()).toBe(theme);
      expect(document.documentElement.dataset['theme']).toBe(theme);
    }
  });

  it('does not access browser APIs on the server platform', () => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), { provide: PLATFORM_ID, useValue: 'server' }],
    });
    const service = TestBed.inject(ThemeService);
    expect(service.theme()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
  });
});
