import { Component, computed, signal } from '@angular/core';

type SkillGroupId =
  | 'automation'
  | 'software'
  | 'data-ai'
  | 'cloud'
  | 'hardware'
  | 'engineering';

type SkillLevel = 'Pratiqué' | 'En développement';

interface Skill {
  name: string;
  level: SkillLevel;
}

interface SkillGroup {
  id: SkillGroupId;
  label: string;
  title: string;
  description: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills-matrix',
  imports: [],
  templateUrl: './skills-matrix.component.html',
  styleUrl: './skills-matrix.component.scss',
})
export class SkillsMatrixComponent {
  protected readonly skillGroups: SkillGroup[] = [
    {
      id: 'automation',
      label: '01',
      title: 'Automatisation industrielle',
      description:
        "Décrire, programmer et superviser le comportement séquentiel d'une machine.",
      skills: [
        { name: 'GRAFCET & GEMMA', level: 'Pratiqué' },
        { name: 'Studio 5000 & Ladder', level: 'Pratiqué' },
        { name: 'ControlLogix & PanelView', level: 'Pratiqué' },
        { name: 'ROS 2 & OpenPLC', level: 'En développement' },
      ],
    },
    {
      id: 'software',
      label: '02',
      title: 'Software',
      description:
        'Concevoir des applications structurées, lisibles et maintenables.',
      skills: [
        { name: 'Angular & TypeScript', level: 'Pratiqué' },
        { name: 'Python & Flask', level: 'Pratiqué' },
        { name: 'Java & C#', level: 'Pratiqué' },
        { name: 'Rust & C++ moderne', level: 'En développement' },
        { name: 'Architecture & tests', level: 'En développement' },
      ],
    },
    {
      id: 'data-ai',
      label: '03',
      title: 'Data & IA',
      description:
        'Transformer des données brutes en information exploitable pour la décision.',
      skills: [
        { name: 'Python, pandas & SQL', level: 'Pratiqué' },
        { name: 'Dash & visualisation', level: 'Pratiqué' },
        { name: 'Pipelines de données', level: 'En développement' },
        { name: 'Machine learning & Hugging Face', level: 'En développement' },
        { name: 'Agents LLM & MCP', level: 'En développement' },
      ],
    },
    {
      id: 'cloud',
      label: '04',
      title: 'Cloud-native & DevOps',
      description:
        "Automatiser la livraison, l'environnement et les outils autour du développement.",
      skills: [
        { name: 'Git & GitHub Actions', level: 'Pratiqué' },
        { name: 'Docker & Compose', level: 'Pratiqué' },
        { name: 'Terraform', level: 'Pratiqué' },
        { name: 'Kubernetes, Cilium & eBPF', level: 'En développement' },
        { name: 'SRE & observabilité', level: 'En développement' },
      ],
    },
    {
      id: 'hardware',
      label: '05',
      title: 'Électronique & embarqué',
      description:
        "Relier capteurs, instrumentation, calcul embarqué et contraintes physiques.",
      skills: [
        { name: 'Instrumentation & mesure', level: 'Pratiqué' },
        { name: 'Électronique', level: 'Pratiqué' },
        { name: 'Raspberry Pi & Arduino', level: 'Pratiqué' },
        { name: 'FPGA, Verilog & VHDL', level: 'En développement' },
      ],
    },
    {
      id: 'engineering',
      label: '06',
      title: 'Ingénierie & simulation',
      description:
        "Modéliser un système, expliciter les hypothèses et rendre les résultats vérifiables.",
      skills: [
        { name: 'Statique & cinématique', level: 'Pratiqué' },
        { name: 'Three.js & visualisation 3D', level: 'Pratiqué' },
        { name: 'Conception de systèmes de production', level: 'En développement' },
        { name: 'Robotique & simulation temps réel', level: 'En développement' },
      ],
    },
  ];

  protected readonly selectedGroupId = signal<SkillGroupId>('automation');

  protected readonly selectedGroup = computed(() =>
    this.skillGroups.find((group) => group.id === this.selectedGroupId()),
  );

  protected selectGroup(groupId: SkillGroupId): void {
    this.selectedGroupId.set(groupId);
  }
}
