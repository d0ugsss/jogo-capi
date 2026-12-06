export interface Tema {
  id: string;
  nome: string;
  /** Índice do nível que libera o tema (0 = A). */
  nivel: number;
  icone: string;
}

export interface Menu {
  id: string;
  nome: string;
  icone: string;
  temas: Tema[];
}

export const MENUS: Menu[] = [
  {
    id: 'fundamentos',
    nome: 'Fundamentos',
    icone: 'stethoscope',
    temas: [
      { id: 'sinais-vitais', nome: 'Sinais vitais e semiologia', nivel: 0, icone: 'heart-pulse' },
      { id: 'biosseguranca', nome: 'Biossegurança e controle de infecção', nivel: 0, icone: 'shield' },
      { id: 'procedimentos', nome: 'Procedimentos e técnicas', nivel: 1, icone: 'syringe' },
      { id: 'processo-enfermagem', nome: 'Processo de Enfermagem e registros', nivel: 2, icone: 'list' },
    ],
  },
  {
    id: 'medicacao',
    nome: 'Medicação',
    icone: 'pill',
    temas: [
      { id: 'adm-segura', nome: 'Administração segura', nivel: 0, icone: 'check' },
      { id: 'calculo', nome: 'Cálculo de medicação', nivel: 0, icone: 'calc' },
      { id: 'farmacologia', nome: 'Farmacologia por sistemas', nivel: 1, icone: 'pill' },
      { id: 'alta-vigilancia', nome: 'Medicamentos de alta vigilância', nivel: 2, icone: 'alert' },
      { id: 'hemoterapia', nome: 'Hemoterapia', nivel: 3, icone: 'droplet' },
    ],
  },
  {
    id: 'urgencia',
    nome: 'Urgência e Emergência',
    icone: 'siren',
    temas: [
      { id: 'triagem', nome: 'Triagem (classificação de risco)', nivel: 0, icone: 'traffic' },
      { id: 'pcr-rcp', nome: 'PCR e RCP', nivel: 1, icone: 'heart' },
      { id: 'trauma-queimados', nome: 'Trauma e queimados', nivel: 2, icone: 'flame' },
      { id: 'sepse-choque', nome: 'Sepse e choque', nivel: 3, icone: 'thermometer' },
      { id: 'avc-iam', nome: 'AVC, IAM e emergências clínicas', nivel: 3, icone: 'brain' },
    ],
  },
  {
    id: 'casos',
    nome: 'Casos clínicos',
    icone: 'clipboard',
    temas: [
      { id: 'casos-ps', nome: 'Pronto-socorro', nivel: 2, icone: 'siren' },
      { id: 'casos-enfermaria', nome: 'Enfermaria', nivel: 2, icone: 'bed' },
      { id: 'casos-aps', nome: 'Atenção Primária', nivel: 2, icone: 'home' },
      { id: 'casos-maternidade', nome: 'Maternidade', nivel: 2, icone: 'baby' },
      { id: 'casos-pediatria', nome: 'Pediatria', nivel: 2, icone: 'smile' },
      { id: 'casos-uti', nome: 'UTI', nivel: 5, icone: 'monitor' },
    ],
  },
  {
    id: 'clinica',
    nome: 'Clínica e especialidades',
    icone: 'bed',
    temas: [
      { id: 'clinica-medica', nome: 'Clínica médica', nivel: 1, icone: 'activity' },
      { id: 'feridas-lpp', nome: 'Feridas e lesão por pressão', nivel: 1, icone: 'bandage' },
      { id: 'centro-cirurgico', nome: 'Centro cirúrgico e CME', nivel: 2, icone: 'scissors' },
      { id: 'uti', nome: 'UTI', nivel: 4, icone: 'monitor' },
    ],
  },
  {
    id: 'ciclos',
    nome: 'Ciclos de vida',
    icone: 'baby',
    temas: [
      { id: 'saude-mulher', nome: 'Saúde da mulher e obstetrícia', nivel: 2, icone: 'heart' },
      { id: 'neo-pediatria', nome: 'Neonatologia e pediatria', nivel: 3, icone: 'baby' },
      { id: 'saude-idoso', nome: 'Saúde do idoso', nivel: 3, icone: 'users' },
      { id: 'saude-mental', nome: 'Saúde mental', nivel: 4, icone: 'brain' },
    ],
  },
  {
    id: 'coletiva',
    nome: 'Saúde coletiva',
    icone: 'home',
    temas: [
      { id: 'sus', nome: 'SUS e políticas', nivel: 1, icone: 'landmark' },
      { id: 'imunizacao', nome: 'Imunização', nivel: 2, icone: 'syringe' },
      { id: 'transmissiveis', nome: 'Doenças transmissíveis e vigilância', nivel: 3, icone: 'bug' },
    ],
  },
  {
    id: 'gestao',
    nome: 'Gestão e ética',
    icone: 'scale',
    temas: [
      { id: 'etica-legislacao', nome: 'Ética e legislação', nivel: 0, icone: 'scale' },
      { id: 'seguranca-paciente', nome: 'Segurança do paciente', nivel: 0, icone: 'shield' },
      { id: 'adm-enfermagem', nome: 'Administração em enfermagem', nivel: 1, icone: 'chart' },
    ],
  },
];

export const TEMAS: Tema[] = MENUS.flatMap((m) => m.temas);
export const TEMA_POR_ID: Record<string, Tema> = Object.fromEntries(TEMAS.map((t) => [t.id, t]));
export const MENU_DO_TEMA: Record<string, Menu> = Object.fromEntries(
  MENUS.flatMap((m) => m.temas.map((t) => [t.id, m] as const)),
);
