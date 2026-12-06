import type { Questao } from '../../types';
import { criar } from './criar';

const SBD = 'Sociedade Brasileira de Diabetes, Diretriz 2024.';
const CLIN = 'Brunner & Suddarth, Tratado de Enfermagem Médico-Cirúrgica.';
const CAB36 = 'Ministério da Saúde, Caderno de Atenção Básica nº 36 (diabetes mellitus).';
const c = criar('clinica-medica');

export const CLINICA: Questao[] = [
  c.mc('cli-01', 1, 'Quais são os sinais clássicos da hiperglicemia?', ['Poliúria, polidipsia, polifagia e perda de peso', 'Sudorese, tremor e palidez', 'Bradicardia e hipotermia', 'Tosse e febre'],
    'Os "4 Ps". Sudorese e tremor sugerem hipoglicemia.', SBD),
  c.par('cli-02', 2, 'Critérios de diagnóstico de diabetes: associe o exame ao valor.', [
    ['Glicemia de jejum', '126 mg/dL ou mais'],
    ['Hemoglobina glicada (HbA1c)', '6,5% ou mais'],
    ['Glicemia 2 h após sobrecarga (TOTG)', '200 mg/dL ou mais'],
  ], 'Sem sintomas claros, o resultado precisa ser confirmado em um segundo exame.', SBD),
  c.mc('cli-03', 1, 'O que é ortopneia?', ['Falta de ar ao deitar, que melhora ao sentar', 'Falta de ar só ao esforço intenso', 'Respiração rápida e profunda', 'Parada respiratória durante o sono'],
    'Comum na insuficiência cardíaca: o paciente dorme com vários travesseiros.', CLIN),
  c.mc('cli-04', 2, 'Qual destes é sinal de congestão na insuficiência cardíaca?', ['Edema de membros inferiores e turgência jugular', 'Pele seca e fria', 'Poliúria', 'Hipotermia'],
    'Também: ganho de peso rápido, estertores pulmonares e dispneia paroxística noturna.', CLIN),
  c.tf('cli-05', 1, 'Na insuficiência cardíaca, o paciente deve se pesar diariamente, no mesmo horário.', true,
    'Ganho de peso rápido indica retenção de líquido e deve ser comunicado.', CLIN),
  c.mc('cli-06', 1, 'Qual a principal causa da DPOC?', ['Tabagismo', 'Sedentarismo', 'Diabetes', 'Hipertensão'],
    'Parar de fumar é a medida que mais muda a evolução da doença.', 'GOLD, Estratégia Global para a DPOC.'),
  c.mc('cli-07', 1, 'Qual medicamento é usado para alívio rápido da crise de asma?', ['Salbutamol inalatório', 'Budesonida oral', 'Montelucaste', 'Omeprazol'],
    'O salbutamol é broncodilatador de ação curta. O espaçador melhora a chegada do remédio ao pulmão.', 'GINA, Estratégia Global para a Asma.'),
  c.mc('cli-08', 1, 'Qual destas é orientação correta para quem tem diabetes cuidar dos pés?', ['Examinar os pés todos os dias e não andar descalço', 'Cortar as unhas bem curtas e arredondadas', 'Usar bolsa de água quente nos pés', 'Deixar os pés de molho por muito tempo'],
    'Unhas cortadas retas, pés secos entre os dedos e calçados confortáveis.', CAB36),
  c.lac('cli-09', 1, 'Fezes pretas, pegajosas e com odor forte, típicas de sangramento digestivo alto, chamam-se ____.', ['melena', 'hematoquezia', 'esteatorreia', 'acolia'],
    'Hematoquezia é sangue vivo nas fezes; esteatorreia, gordura; acolia, fezes claras.', CLIN),
  c.mc('cli-10', 3, 'Na encefalopatia hepática, qual medicamento reduz a amônia no intestino?', ['Lactulose', 'Furosemida', 'Omeprazol', 'Dipirona'],
    'A lactulose acidifica o intestino e aumenta as evacuações, eliminando amônia.', CLIN),
  c.mc('cli-11', 2, 'Quais sintomas são típicos do hipotireoidismo?', ['Cansaço, ganho de peso, intolerância ao frio e constipação', 'Perda de peso, calor e diarreia', 'Febre alta e tosse', 'Poliúria e polidipsia'],
    'O hipertireoidismo é o oposto: perda de peso, intolerância ao calor, taquicardia.', CLIN),
  c.mc('cli-12', 2, 'Como orientar o uso da levotiroxina?', ['Em jejum, de 30 a 60 minutos antes do café', 'Junto com o almoço', 'Com leite, para proteger o estômago', 'Somente quando houver cansaço'],
    'Alimentos, cálcio e ferro atrapalham a absorção.', CLIN),
  c.tf('cli-13', 3, 'Na hipercalemia, o ECG pode mostrar ondas T altas e apiculadas.', true,
    'Potássio alto pode causar arritmias graves: é uma emergência.', CLIN),
  c.tf('cli-14', 2, 'Na doença renal crônica avançada, é preciso atenção ao potássio e ao volume de líquidos.', true,
    'Rins doentes eliminam menos potássio e água: risco de hipercalemia e edema.', CLIN),
];

const LPP = 'Ministério da Saúde/ANVISA, Protocolo para prevenção de úlcera (lesão) por pressão (2013); NPIAP, classificação de 2016.';
const COB = 'Brunner & Suddarth, Tratado de Enfermagem Médico-Cirúrgica; Geovanini, Tratado de feridas e curativos.';
const l = criar('feridas-lpp');

export const FERIDAS: Questao[] = [
  l.par('lpp-01', 2, 'Associe o estágio da lesão por pressão à descrição.', [
    ['Estágio 1', 'Pele íntegra com eritema que não embranquece'],
    ['Estágio 2', 'Perda parcial da pele, com derme exposta'],
    ['Estágio 3', 'Perda total da pele, gordura visível'],
    ['Estágio 4', 'Exposição de músculo, tendão ou osso'],
  ], 'Classificação de 2016 do NPIAP (antigo NPUAP), usada no Brasil.', LPP),
  l.mc('lpp-02', 2, 'Lesão com perda total de tecido, mas o leito está coberto por esfacelo ou escara e não dá para ver a profundidade. Como se classifica?', ['Não classificável', 'Estágio 1', 'Estágio 2', 'Lesão tissular profunda'],
    'Só depois da remoção do tecido desvitalizado é possível estadiar.', LPP),
  l.mc('lpp-03', 3, 'Área de pele íntegra, vermelho-escura ou arroxeada, que não embranquece. Como se classifica?', ['Lesão por pressão tissular profunda', 'Estágio 1', 'Estágio 3', 'Dermatite associada à incontinência'],
    'Indica dano no tecido profundo; pode evoluir rápido.', LPP),
  l.mc('lpp-04', 1, 'Na escala de Braden, o que significa uma pontuação baixa?', ['Maior risco de lesão por pressão', 'Menor risco de lesão por pressão', 'Risco de queda', 'Dor intensa'],
    'A escala vai de 6 a 23: quanto menor, maior o risco.', 'Escala de Braden, adaptação brasileira (Paranhos e Santos, 1999).'),
  l.tf('lpp-05', 1, 'Áreas avermelhadas sobre proeminências ósseas devem ser massageadas para melhorar a circulação.', false,
    'A massagem pode lesar ainda mais o tecido. Alivie a pressão e reposicione.', LPP),
  l.mc('lpp-06', 1, 'Com que frequência, em geral, se faz a mudança de decúbito do paciente acamado com risco de lesão?', ['A cada 2 horas', 'A cada 8 horas', 'Uma vez por plantão de 12 horas', 'Só quando ele pedir'],
    'A frequência é ajustada à avaliação individual e à superfície de apoio.', LPP),
  l.par('lpp-07', 3, 'Associe a cobertura à indicação principal.', [
    ['Alginato de cálcio', 'Exsudato abundante e sangramento leve'],
    ['Hidrogel', 'Hidratar leito seco e desbridamento autolítico'],
    ['Carvão ativado com prata', 'Feridas com odor e infecção'],
    ['Ácidos graxos essenciais (AGE)', 'Hidratar e proteger pele íntegra'],
  ], 'A escolha depende do leito da ferida, do exsudato e da presença de infecção.', COB),
  l.par('lpp-08', 2, 'Associe o tecido à aparência.', [
    ['Granulação', 'Vermelho vivo, úmido e granuloso'],
    ['Esfacelo', 'Amarelado, úmido e aderido'],
    ['Necrose (escara)', 'Preta ou marrom, seca e endurecida'],
  ], 'O tecido de granulação é sinal de cicatrização; esfacelo e necrose atrasam o processo.', COB),
  l.par('lpp-09', 2, 'Associe o tipo de cicatrização à descrição.', [
    ['Primeira intenção', 'Bordas aproximadas, como na sutura'],
    ['Segunda intenção', 'Ferida aberta que fecha por granulação'],
    ['Terceira intenção', 'Fechamento tardio, após tratar infecção'],
  ], 'A segunda intenção é mais lenta e deixa cicatriz maior.', COB),
  l.mc('lpp-10', 1, 'Qual a região mais comum de lesão por pressão em paciente acamado em decúbito dorsal?', ['Sacral', 'Occipital', 'Cotovelo', 'Escápula'],
    'Calcâneos também são muito acometidos: mantenha-os elevados, sem apoio.', LPP),
];
