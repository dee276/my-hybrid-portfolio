import { Component, computed, inject } from '@angular/core';

import { ProjectFilter } from '../../core/models/project.model';
import { ContentService } from '../../core/services/content.service';
import { ProjectService } from '../../core/services/project.service';
import { ProjectCardComponent } from './components/project-card/project-card.component';

@Component({
  selector: 'app-portfolio',
  imports: [ProjectCardComponent],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
})
export class PortfolioComponent {
  protected readonly projectService = inject(ProjectService);
  protected readonly content = inject(ContentService);
  protected readonly filters = computed<Array<{ label: string; value: ProjectFilter }>>(() => {
    const labels = this.content.content().portfolio.filters;
    return [
      { value: 'all', label: labels.all },
      { value: 'data-ai', label: labels['data-ai'] },
      { value: 'software', label: labels.software },
      { value: 'cloud-devops', label: labels['cloud-devops'] },
      { value: 'automation', label: labels.automation },
      { value: 'engineering', label: labels.engineering },
    ];
  });
}
