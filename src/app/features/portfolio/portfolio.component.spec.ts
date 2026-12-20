import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PortfolioComponent } from './portfolio.component';

describe('PortfolioComponent', () => {
  let component: PortfolioComponent;
  let fixture: ComponentFixture<PortfolioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter projects when a filter button is clicked', () => {
  const compiled = fixture.nativeElement as HTMLElement;
  const buttons = Array.from(compiled.querySelectorAll('button'));

  const dataButton = buttons.find((button) =>
    button.textContent?.includes('Data'),
  );

  dataButton?.click();
  fixture.detectChanges();

  const cards = compiled.querySelectorAll('app-project-card');

  expect(cards.length).toBe(2);
  expect(compiled.textContent).toContain('FleetPulse');
  expect(compiled.textContent).toContain('Retail Analytics Platform');
  expect(compiled.textContent).not.toContain('Physics Engineering Hub');
  expect(compiled.textContent).not.toContain('AI Coding Agent');
  expect(dataButton?.getAttribute('aria-pressed')).toBe('true');
});

it('should isolate the automation project', () => {
  const compiled = fixture.nativeElement as HTMLElement;
  const buttons = Array.from(compiled.querySelectorAll('button'));

  const automationButton = buttons.find((button) =>
    button.textContent?.includes('Automatisation'),
  );

  automationButton?.click();
  fixture.detectChanges();

  const cards = compiled.querySelectorAll('app-project-card');
  expect(cards.length).toBe(1);
  expect(compiled.textContent).toContain('Cellule automatisée Festo');
});


});
