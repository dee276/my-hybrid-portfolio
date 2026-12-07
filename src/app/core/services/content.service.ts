import { computed, inject, Injectable } from '@angular/core';
import { CONTENT } from '../i18n/content';
import { LocalizedPage } from '../i18n/i18n.model';
import { LanguageService } from './language.service';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly languageService = inject(LanguageService);
  readonly content = computed(() => CONTENT[this.languageService.language()]);

  localizedPath(page: LocalizedPage): string {
    const suffix = page === 'home' ? '' : `/${page}`;
    return `/${this.languageService.language()}${suffix}`;
  }
}
