import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Router } from '@angular/router';
import { routes } from '../../../app.routes';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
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
    expect(compiled.querySelector('[role="group"]')?.getAttribute('aria-label')).toBe('Language / Langue');
    expect(compiled.querySelectorAll('.language-switcher button').length).toBe(2);
    expect(compiled.querySelector('.theme-toggle')?.getAttribute('aria-label')).toBe('Activer le thème sombre');
    expect(compiled.querySelector('.theme-toggle')?.getAttribute('aria-pressed')).toBe('false');
  });

  it('renders all English navigation links after switching language', async () => {
    await TestBed.inject(Router).navigateByUrl('/en');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(Array.from(compiled.querySelectorAll('nav a')).map((link) => link.getAttribute('href'))).toEqual(['/en', '/en/about', '/en/skills', '/en/portfolio', '/en/author']);
  });
});
