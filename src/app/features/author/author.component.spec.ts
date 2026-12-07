import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AuthorComponent } from './author.component';

describe('AuthorComponent', () => {
  let fixture: ComponentFixture<AuthorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthorComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthorComponent);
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
});
