import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Router } from '@angular/router';
import { routes } from '../../app.routes';

import { AuthorComponent } from './author.component';

describe('AuthorComponent', () => {
  let fixture: ComponentFixture<AuthorComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthorComponent],
      providers: [provideZonelessChangeDetection(), provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthorComponent);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should render the completed manual', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('GRAFCET et GEMMA');
    expect(compiled.textContent).toContain('89 pages');
    expect(compiled.textContent).toContain('Manuel complété');
    expect(compiled.textContent).toContain(
      'De zéro au niveau junior fonctionnel : Grafcet, machine de Moore, diagramme échelle et GEMMA',
    );
    expect(compiled.textContent).toContain(
      'première et deuxième année et stagiaires arrivant sur un projet d’automatisation',
    );
  });

  it('renders the English manual metadata', async () => {
    await router.navigateByUrl('/en/author');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('MANUAL 01');
    expect(compiled.textContent).toContain('Completed manual');
    expect(compiled.textContent).toContain('First- and second-year students and interns joining an automation project');
  });
});
