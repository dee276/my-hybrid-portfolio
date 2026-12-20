import { Component, computed, inject, signal } from '@angular/core';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-skills-matrix',
  imports: [],
  templateUrl: './skills-matrix.component.html',
  styleUrl: './skills-matrix.component.scss',
})
export class SkillsMatrixComponent {
  protected readonly content = inject(ContentService);
  protected readonly selectedGroupId = signal('automation');
  protected readonly selectedGroup = computed(() => this.content.content().skills.groups.find((group) => group.id === this.selectedGroupId()));

  protected selectGroup(groupId: string): void {
    this.selectedGroupId.set(groupId);
  }
}
