import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the main highlights', () => {
  const compiled = fixture.nativeElement as HTMLElement;
  const cards = compiled.querySelectorAll('.highlights article');

  expect(cards.length).toBe(4);
  expect(compiled.textContent).toContain('Parcours hybride');
  expect(compiled.textContent).toContain('Matrice de compétences');
  expect(compiled.textContent).toContain('Projets d’ingénierie');
  expect(compiled.textContent).toContain('Auteur technique');
});

});
