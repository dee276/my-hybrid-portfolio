import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectService } from './project.service';

describe('ProjectService', () => {
  let service: ProjectService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
    service = TestBed.inject(ProjectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all projects by default', () => {
    expect(service.filteredProjects().length).toBe(6);
  });

  it('should filter projects by quadrant', () => {
    service.updateFilter('data-ai');

    expect(service.selectedFilter()).toBe('data-ai');
    expect(service.filteredProjects().length).toBe(2);
    expect(service.filteredProjects().every((project) => project.quadrant === 'data-ai')).toBeTrue();
  });

  it('should expose the industrial automation project', () => {
    service.updateFilter('automation');

    expect(service.filteredProjects().length).toBe(1);
    expect(service.filteredProjects()[0].title).toContain('Festo');
  });
});
