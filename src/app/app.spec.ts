import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { routes } from './app.routes';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection(), provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the app shell', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
  });

  it('provides a localized skip link and focuses main content after route navigation', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.skip-link')?.textContent).toContain('Aller au contenu principal');
    expect(compiled.querySelector('.skip-link')?.getAttribute('href')).toBe('#main-content');
    const main = compiled.querySelector('main#main-content') as HTMLElement;
    expect(main.getAttribute('tabindex')).toBe('-1');
    const focusSpy = spyOn(main, 'focus').and.callThrough();
    (compiled.querySelector('.skip-link') as HTMLAnchorElement).click();
    expect(document.activeElement).toBe(main);

    await router.navigateByUrl('/fr');
    await new Promise((resolve) => setTimeout(resolve));
    focusSpy.calls.reset();

    await router.navigateByUrl('/fr/about');
    await new Promise((resolve) => setTimeout(resolve));
    expect(document.activeElement).toBe(compiled.querySelector('main#main-content'));
    expect(focusSpy).toHaveBeenCalled();
    expect(focusSpy.calls.mostRecent().args.length).toBe(0);

    await router.navigateByUrl('/en');
    fixture.detectChanges();
    expect(compiled.querySelector('.skip-link')?.textContent).toContain('Skip to main content');
  });
});
