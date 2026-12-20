import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { Theme } from '../i18n/i18n.model';

export const THEME_STORAGE_KEY = 'dudley-portfolio-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly explicitPreference = signal<Theme | null>(null);
  private readonly systemPreference = signal<Theme>('light');
  private mediaQuery: MediaQueryList | null = null;

  readonly theme = computed(() => this.explicitPreference() ?? this.systemPreference());
  readonly hasExplicitPreference = computed(() => this.explicitPreference() !== null);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.restorePreference();
      this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      this.systemPreference.set(this.mediaQuery.matches ? 'dark' : 'light');
      this.mediaQuery.addEventListener('change', (event) => {
        if (!this.hasExplicitPreference()) {
          this.systemPreference.set(event.matches ? 'dark' : 'light');
          this.applyTheme(this.theme());
        }
      });
    }

    this.applyTheme(this.theme());
  }

  setTheme(theme: Theme): void {
    this.explicitPreference.set(theme);
    if (isPlatformBrowser(this.platformId)) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Storage can be unavailable in privacy-restricted browser contexts.
      }
    }
    this.applyTheme(theme);
  }

  toggleTheme(): void {
    this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  private restorePreference(): void {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        this.explicitPreference.set(stored);
      }
    } catch {
      // Storage can be unavailable in privacy-restricted browser contexts.
    }
  }

  private applyTheme(theme: Theme): void {
    this.document.documentElement?.setAttribute('data-theme', theme);
  }
}
