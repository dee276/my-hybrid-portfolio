import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Language } from '../i18n/i18n.model';
import { CONTENT } from '../i18n/content';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly url = signal(this.router.url);

  readonly language = computed<Language>(() => this.url().split('?')[0].split('/')[1] === 'en' ? 'en' : 'fr');

  constructor() {
    this.updateDocumentLanguage(this.language());
    this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd)).subscribe((event) => {
      this.url.set(event.urlAfterRedirects);
      this.updateDocumentLanguage(event.urlAfterRedirects.split('?')[0].split('/')[1] === 'en' ? 'en' : 'fr');
    });
  }

  private updateDocumentLanguage(language: Language): void {
    this.document.documentElement.lang = language;
    this.document.querySelector('meta[name="description"]')?.setAttribute('content', CONTENT[language].metaDescription);
  }

  switchTo(language: Language): Promise<boolean> {
    const segments = this.router.url.split('?')[0].split('/').filter(Boolean);
    const pageSegments = segments[0] === 'fr' || segments[0] === 'en' ? segments.slice(1) : segments;
    return this.router.navigate(['/', language, ...pageSegments]);
  }
}
