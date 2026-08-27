import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioComponent } from './portfolio.component';

describe('PortfolioComponent', () => {
  let component: PortfolioComponent;
  let fixture: ComponentFixture<PortfolioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioComponent],
      providers: [provideZonelessChangeDetection()],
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

  expect(cards.length).toBe(1);
  expect(compiled.textContent).toContain('Market Intelligence Automated Scraper');
  expect(compiled.textContent).not.toContain('SmartFactory IoT Gateway');
  expect(compiled.textContent).not.toContain('LXTApp Architecture Engine');
});

it('should render an empty state when no project matches the selected filter', () => {
  const compiled = fixture.nativeElement as HTMLElement;
  const buttons = Array.from(compiled.querySelectorAll('button'));

  const devopsButton = buttons.find((button) =>
    button.textContent?.includes('DevOps'),
  );

  devopsButton?.click();
  fixture.detectChanges();

  const cards = compiled.querySelectorAll('app-project-card');
  const emptyState = compiled.querySelector('.empty-state');

  expect(cards.length).toBe(0);
  expect(emptyState).toBeTruthy();
  expect(emptyState?.textContent).toContain(
    "Aucun projet ne correspond à ce filtre pour l'instant",
  );
});


});
