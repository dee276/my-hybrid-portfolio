import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SkillsMatrixComponent } from './skills-matrix.component';

describe('SkillsMatrixComponent', () => {
  let component: SkillsMatrixComponent;
  let fixture: ComponentFixture<SkillsMatrixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsMatrixComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillsMatrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update the selected skill group when a matrix button is clicked', () => {
  const compiled = fixture.nativeElement as HTMLElement;
  const buttons = compiled.querySelectorAll('button');

  expect(buttons.length).toBe(6);

  const dataButton = Array.from(buttons).find((button) =>
    button.textContent?.includes('Data'),
  );

  dataButton?.click();
  fixture.detectChanges();

  expect(compiled.querySelector('.details h2')?.textContent).toContain('Data');
  expect(dataButton?.getAttribute('aria-pressed')).toBe('true');
  });

  it('should distinguish practiced and developing skills', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Pratiqué et démontré');
    expect(compiled.textContent).toContain('En développement actif');
    expect(compiled.textContent).toContain('Objectif professionnel');
    expect(compiled.textContent).toContain('GRAFCET & GEMMA');
    expect(compiled.textContent).toContain('Studio 5000');
    expect(compiled.textContent).toContain('PanelView');

    const automationDetails = compiled.querySelector('.details');
    expect(automationDetails?.textContent).toContain('Pratiqué et démontré');

    const hardwareButton = Array.from(compiled.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Électronique'),
    );
    hardwareButton?.click();
    fixture.detectChanges();

    expect(compiled.textContent).toContain('Raspberry Pi & Arduino');
  });

});
