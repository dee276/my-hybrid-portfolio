import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Router } from '@angular/router';
import { routes } from '../../../app.routes';
import { THEME_STORAGE_KEY } from '../../../core/services/theme.service';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    localStorage.removeItem(THEME_STORAGE_KEY);
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideZonelessChangeDetection(), provideRouter(routes)],
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders localized navigation and an accessible language switcher', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('nav a'));

    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/fr', '/fr/about', '/fr/skills', '/fr/portfolio', '/fr/author']);
    expect(compiled.querySelector('[role="group"]')?.getAttribute('aria-label')).toBe('Langue');
    expect(compiled.querySelectorAll('.language-switcher button').length).toBe(2);
    expect(compiled.querySelector('.theme-toggle')?.getAttribute('aria-label')).toBe('Activer le thème sombre');
    expect(compiled.querySelector('.theme-toggle')?.getAttribute('aria-pressed')).toBe('false');
  });

  it('renders all English navigation links after switching language', async () => {
    await TestBed.inject(Router).navigateByUrl('/en/portfolio');
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(Array.from(compiled.querySelectorAll('nav a')).map((link) => link.getAttribute('href'))).toEqual(['/en', '/en/about', '/en/skills', '/en/portfolio', '/en/author']);
    const activeLinks = Array.from(compiled.querySelectorAll('nav a[aria-current="page"]'));
    expect(activeLinks.length).toBe(1);
    expect(activeLinks[0].getAttribute('href')).toBe('/en/portfolio');
  });

  it('renders an English theme button that toggles its accessible state', async () => {
    await TestBed.inject(Router).navigateByUrl('/en');
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('.theme-toggle') as HTMLButtonElement;
    const languageGroup = fixture.nativeElement.querySelector('.language-switcher');

    expect(languageGroup?.getAttribute('aria-label')).toBe('Language');
    expect(button.textContent).toContain('Dark theme');
    expect(button.getAttribute('aria-label')).toBe('Activate dark theme');
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(button.tagName).toBe('BUTTON');
    expect(button.type).toBe('button');
    button.focus();
    expect(document.activeElement).toBe(button);

    button.click();
    fixture.detectChanges();

    expect(document.activeElement).toBe(button);
    expect(button.textContent).toContain('Light theme');
    expect(button.getAttribute('aria-label')).toBe('Activate light theme');
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });
});
