import type { Questao } from '../../types';
import { criar } from './criar';

const KURC = 'Kurcgant P. (coord.), Gerenciamento em Enfermagem.';
const MARQ = 'Marquis e Huston, Administração e Liderança em Enfermagem.';
const a = criar('adm-enfermagem');

export const ADMINISTRACAO: Questao[] = [
  a.par('ade-01', 2, 'Associe a teoria administrativa ao seu foco.', [
    ['Científica (Taylor)', 'Divisão e padronização das tarefas'],
    ['Clássica (Fayol)', 'Funções administrativas e estrutura'],
    ['Burocrática (Weber)', 'Normas, hierarquia e impessoalidade'],
    ['Relações Humanas (Mayo)', 'Pessoas, grupos e motivação'],
  ], 'A enfermagem hospitalar herdou muito da divisão de tarefas de Taylor e das normas de Weber.', KURC),
  a.ord('ade-02', 2, 'Ordene as funções administrativas segundo Fayol.', ['Planejar', 'Organizar', 'Comandar', 'Coordenar', 'Controlar'],
    'Conhecidas pela sigla POCCC.', KURC),
  a.par('ade-03', 2, 'Associe o estilo de liderança à descrição.', [
    ['Autocrático', 'O líder decide sozinho e dá ordens'],
    ['Democrático', 'O líder decide com a participação da equipe'],
    ['Laissez-faire (liberal)', 'O líder deixa o grupo decidir, com pouca orientação'],
  ], 'Nenhum estilo serve para tudo: numa PCR, o comando direto é necessário.', MARQ),
  a.mc('ade-04', 3, 'Na liderança situacional (Hersey e Blanchard), o estilo do líder depende principalmente de quê?', ['Da maturidade e da competência do liderado', 'Do tempo de serviço do líder', 'Do salário da equipe', 'Do tamanho do hospital'],
    'Com equipe imatura, o líder orienta mais; com equipe madura, delega mais.', MARQ),
  a.ord('ade-05', 2, 'Sistema de Classificação de Pacientes (Fugulin): ordene do MENOR para o MAIOR grau de dependência.', ['Cuidados mínimos', 'Cuidados intermediários', 'Alta dependência', 'Cuidados semi-intensivos', 'Cuidados intensivos'],
    'A classificação orienta o dimensionamento da equipe de enfermagem.', 'Fugulin, Gaidzinski e Kurcgant, Rev. Latino-Am. Enfermagem, 2005.'),
  a.mc('ade-06', 2, 'No dimensionamento de pessoal, para que serve o Índice de Segurança Técnica (IST)?', ['Cobrir ausências previstas e imprevistas, como férias, folgas e faltas', 'Medir a satisfação do paciente', 'Calcular o salário da equipe', 'Classificar o risco de queda'],
    'O IST é um acréscimo ao quadro de pessoal para que a escala não fique descoberta.', KURC),
  a.par('ade-07', 2, 'Associe o tipo de indicador de qualidade (Donabedian) ao exemplo.', [
    ['Estrutura', 'Número de enfermeiros por leito'],
    ['Processo', 'Adesão à higiene das mãos'],
    ['Resultado', 'Taxa de quedas de pacientes'],
  ], 'Estrutura é o que existe; processo, o que se faz; resultado, o que acontece com o paciente.', 'Donabedian A., The quality of care, JAMA, 1988.'),
  a.par('ade-08', 2, 'Associe o tipo de auditoria ao momento.', [
    ['Retrospectiva', 'Depois da alta, com o prontuário fechado'],
    ['Concorrente (operacional)', 'Durante a internação'],
    ['Prospectiva', 'Antes do atendimento, como na autorização prévia'],
  ],
    'A auditoria concorrente permite corrigir falhas enquanto o paciente ainda está internado.', KURC),
  a.ord('ade-09', 1, 'Ordene as etapas do ciclo PDCA.', ['Planejar (Plan)', 'Executar (Do)', 'Verificar (Check)', 'Agir (Act)'],
    'É um ciclo contínuo de melhoria: depois de agir, planeja-se de novo.', MARQ),
  a.mc('ade-10', 2, 'Na análise SWOT (FOFA) do planejamento estratégico, o que são as "oportunidades"?', ['Fatores externos favoráveis', 'Fatores internos favoráveis', 'Fatores internos desfavoráveis', 'Metas financeiras'],
    'Forças e fraquezas são internas; oportunidades e ameaças, externas.', MARQ),
  a.tf('ade-11', 2, 'A educação permanente em saúde parte dos problemas do dia a dia do trabalho para promover aprendizagem.', true,
    'A Política Nacional de Educação Permanente em Saúde foi instituída em 2004.', 'Portaria MS nº 198/2004 (Política Nacional de Educação Permanente em Saúde).'),
  a.tf('ade-12', 1, 'O responsável técnico pelo serviço de enfermagem de uma instituição deve ser enfermeiro.', true,
    'A responsabilidade técnica é registrada no COREN por meio da Anotação de Responsabilidade Técnica (ART).', 'COFEN, normas de Anotação de Responsabilidade Técnica pelo serviço de enfermagem.'),
  a.mc('ade-13', 3, 'A matriz GUT ajuda a priorizar problemas. O que significam as letras?', ['Gravidade, Urgência e Tendência', 'Gestão, Uso e Tempo', 'Grau, Unidade e Total', 'Gasto, Utilidade e Tarefa'],
    'Cada problema recebe nota nos três critérios; os maiores produtos são atacados primeiro.', KURC),
];
