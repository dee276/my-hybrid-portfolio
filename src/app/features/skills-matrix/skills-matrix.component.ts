import { Component, computed, signal } from '@angular/core';

type SkillGroupId =
  | 'automation'
  | 'software'
  | 'data-ai'
  | 'cloud'
  | 'hardware'
  | 'engineering';

type SkillLevel = 'Pratiqué et démontré' | 'En développement actif' | 'Objectif professionnel';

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
        { name: 'GRAFCET & GEMMA', level: 'Pratiqué et démontré' },
        { name: 'Studio 5000', level: 'Pratiqué et démontré' },
        { name: 'Ladder', level: 'Pratiqué et démontré' },
        { name: 'ControlLogix', level: 'Pratiqué et démontré' },
        { name: 'PanelView', level: 'Pratiqué et démontré' },
        { name: 'ROS 2 & OpenPLC', level: 'Objectif professionnel' },
      ],
    },
    {
      id: 'software',
      label: '02',
      title: 'Software',
      description:
        'Concevoir des applications structurées, lisibles et maintenables.',
      skills: [
        { name: 'Angular & TypeScript', level: 'Pratiqué et démontré' },
        { name: 'Python & Flask', level: 'Pratiqué et démontré' },
        { name: 'Java', level: 'Pratiqué et démontré' },
        { name: 'C#', level: 'En développement actif' },
        { name: 'Rust & C++ moderne', level: 'En développement actif' },
        { name: 'Architecture & tests', level: 'En développement actif' },
      ],
    },
    {
      id: 'data-ai',
      label: '03',
      title: 'Data & IA',
      description:
        'Transformer des données brutes en information exploitable pour la décision.',
      skills: [
        { name: 'Python & SQL', level: 'Pratiqué et démontré' },
        { name: 'Dash & visualisation', level: 'Pratiqué et démontré' },
        { name: 'Pandas & pipelines de données', level: 'En développement actif' },
        { name: 'Machine learning & Hugging Face', level: 'Objectif professionnel' },
        { name: 'Agents LLM & MCP', level: 'En développement actif' },
      ],
    },
    {
      id: 'cloud',
      label: '04',
      title: 'Cloud-native & DevOps',
      description:
        "Automatiser la livraison, l'environnement et les outils autour du développement.",
      skills: [
        { name: 'Git & GitHub Actions', level: 'Pratiqué et démontré' },
        { name: 'Docker & Compose', level: 'Pratiqué et démontré' },
        { name: 'Terraform', level: 'En développement actif' },
        { name: 'Kubernetes, Cilium & eBPF', level: 'Objectif professionnel' },
        { name: 'SRE & observabilité', level: 'Objectif professionnel' },
      ],
    },
    {
      id: 'hardware',
      label: '05',
      title: 'Électronique & embarqué',
      description:
        "Relier capteurs, instrumentation, calcul embarqué et contraintes physiques.",
      skills: [
        { name: 'Instrumentation & mesure', level: 'Pratiqué et démontré' },
        { name: 'Électronique', level: 'Pratiqué et démontré' },
        { name: 'Raspberry Pi & Arduino', level: 'En développement actif' },
        { name: 'FPGA, Verilog & VHDL', level: 'Objectif professionnel' },
      ],
    },
    {
      id: 'engineering',
      label: '06',
      title: 'Ingénierie & simulation',
      description:
        "Modéliser un système, expliciter les hypothèses et rendre les résultats vérifiables.",
      skills: [
        { name: 'Statique & cinématique', level: 'Pratiqué et démontré' },
        { name: 'Three.js & visualisation 3D', level: 'Pratiqué et démontré' },
        { name: 'Conception de systèmes de production', level: 'En développement actif' },
        { name: 'Robotique & simulation temps réel', level: 'Objectif professionnel' },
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
