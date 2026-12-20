import { Component, inject, input } from '@angular/core';

import { ContentService } from '../../../../core/services/content.service';
import { Project } from '../../../../core/models/project.model';

@Component({
  selector: 'app-project-card',
  imports: [],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
})
export class ProjectCardComponent {
  protected readonly content = inject(ContentService);
  readonly project = input.required<Project>();
}
