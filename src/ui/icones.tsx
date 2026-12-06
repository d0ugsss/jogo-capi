import {
  Activity,
  Baby,
  Bandage,
  BedDouble,
  Brain,
  Bug,
  Calculator,
  ChartColumn,
  CircleCheck,
  ClipboardList,
  Droplet,
  Flame,
  Heart,
  HeartPulse,
  House,
  Landmark,
  ListChecks,
  Monitor,
  Pill,
  Scale,
  Scissors,
  Shield,
  Siren,
  Smile,
  Stethoscope,
  Syringe,
  Thermometer,
  TrafficCone,
  TriangleAlert,
  Users,
} from 'lucide-preact';
import type { LucideIcon } from 'lucide-preact';

type Icone = LucideIcon;

export const ICONES: Record<string, Icone> = {
  stethoscope: Stethoscope,
  'heart-pulse': HeartPulse,
  shield: Shield,
  syringe: Syringe,
  list: ListChecks,
  pill: Pill,
  check: CircleCheck,
  calc: Calculator,
  alert: TriangleAlert,
  droplet: Droplet,
  siren: Siren,
  traffic: TrafficCone,
  heart: Heart,
  flame: Flame,
  thermometer: Thermometer,
  brain: Brain,
  clipboard: ClipboardList,
  bed: BedDouble,
  home: House,
  baby: Baby,
  smile: Smile,
  monitor: Monitor,
  activity: Activity,
  bandage: Bandage,
  scissors: Scissors,
  users: Users,
  landmark: Landmark,
  bug: Bug,
  scale: Scale,
  chart: ChartColumn,
};

/** Cor de cada menu (fundo dos ícones). */
export const COR_MENU: Record<string, string> = {
  fundamentos: '#14B8A6',
  medicacao: '#FF6B6B',
  urgencia: '#E11D48',
  casos: '#F59E0B',
  clinica: '#0EA5E9',
  ciclos: '#EC4899',
  coletiva: '#22C55E',
  gestao: '#6366F1',
};

export function IconeTema({ nome, size = 24 }: { nome: string; size?: number }) {
  const I = ICONES[nome] ?? Stethoscope;
  return <I size={size} strokeWidth={2.4} />;
}
