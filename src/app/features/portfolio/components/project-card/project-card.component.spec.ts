import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Project } from '../../../../core/models/project.model';
import { ProjectCardComponent } from './project-card.component';

describe('ProjectCardComponent', () => {
  let component: ProjectCardComponent;
  let fixture: ComponentFixture<ProjectCardComponent>;
  const project: Project = {
    id: 'test-project',
    title: 'Test Project',
    subtitle: 'Testing',
    description: 'A project used by the component spec.',
    problem: 'Test problem',
    outcome: 'Test outcome',
    quadrant: 'software',
    quadrantLabel: 'Software',
    status: 'released',
    statusLabel: 'Complété',
    techStack: ['Angular', 'TypeScript'],
    features: ['Required input coverage'],
    gitLink: 'https://github.com/example/test-project',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCardComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectCardComponent);
    fixture.componentRef.setInput('project', project);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
