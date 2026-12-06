import type { Questao } from '../../types';
import { criar } from './criar';

const L8080 = 'Lei nº 8.080/1990 (Lei Orgânica da Saúde).';
const L8142 = 'Lei nº 8.142/1990 (participação da comunidade e recursos do SUS).';
const PNAB = 'Portaria MS nº 2.436/2017 (Política Nacional de Atenção Básica).';
const CF = 'Constituição Federal de 1988, art. 196.';
const s = criar('sus');

export const SUS: Questao[] = [
  s.mc('sus-01', 1, 'Qual lei dispõe sobre a organização e o funcionamento dos serviços do SUS?', ['Lei 8.080/1990', 'Lei 8.142/1990', 'Lei 7.498/1986', 'Lei 13.787/2018'],
    'É a Lei Orgânica da Saúde: promoção, proteção e recuperação da saúde.', L8080),
  s.mc('sus-02', 1, 'Qual lei trata da participação da comunidade na gestão do SUS?', ['Lei 8.142/1990', 'Lei 8.080/1990', 'Lei 5.905/1973', 'Portaria 2.436/2017'],
    'Ela cria as instâncias de controle social: Conferências e Conselhos de Saúde.', L8142),
  s.mc('sus-03', 2, 'De quanto em quanto tempo acontece a Conferência de Saúde?', ['A cada 4 anos', 'Todo ano', 'A cada 2 anos', 'A cada 10 anos'],
    'Ela avalia a situação de saúde e propõe diretrizes para a política de saúde.', L8142),
  s.tf('sus-04', 2, 'O Conselho de Saúde tem caráter permanente e deliberativo.', true,
    'Ele atua na formulação de estratégias e no controle da execução da política de saúde.', L8142),
  s.mc('sus-05', 2, 'Nos Conselhos de Saúde, qual a proporção de usuários?', ['Paritária: 50% das vagas', '25% das vagas', 'Um terço das vagas', '10% das vagas'],
    'A representação dos usuários é paritária em relação ao conjunto dos demais segmentos.', L8142),
  s.par('sus-06', 2, 'Associe o princípio ao seu significado.', [
    ['Universalidade', 'Acesso para todos, sem discriminação'],
    ['Integralidade', 'Ações de prevenção e cura, em todos os níveis'],
    ['Equidade', 'Mais atenção a quem mais precisa'],
  ], 'São os princípios doutrinários do SUS.', L8080),
  s.mc('sus-07', 2, 'Qual destes é um princípio ORGANIZATIVO do SUS?', ['Descentralização', 'Universalidade', 'Integralidade', 'Equidade'],
    'Organizativos: descentralização, regionalização e hierarquização, participação da comunidade.', L8080),
  s.lac('sus-08', 1, '"A saúde é direito de todos e ____ do Estado."', ['dever', 'opção', 'favor', 'escolha'],
    'Texto do art. 196 da Constituição Federal.', CF),
  s.tf('sus-09', 1, 'A Atenção Primária é a porta de entrada preferencial do SUS e coordena o cuidado na rede.', true,
    'A Atenção Básica ordena o fluxo do usuário pela Rede de Atenção à Saúde.', PNAB),
  s.mc('sus-10', 2, 'Qual a composição mínima de uma equipe de Saúde da Família?', [
    'Médico, enfermeiro, auxiliar ou técnico de enfermagem e agentes comunitários de saúde',
    'Médico e enfermeiro apenas',
    'Enfermeiro, dentista e farmacêutico',
    'Médico, psicólogo e assistente social',
  ], 'Profissionais de saúde bucal podem compor a equipe, mas não fazem parte do mínimo.', PNAB),
  s.mc('sus-11', 3, 'Pela PNAB 2017, quantas pessoas são recomendadas por equipe de Saúde da Família?', ['De 2.000 a 3.500 pessoas', 'Até 500 pessoas', 'De 8.000 a 10.000 pessoas', 'Não há recomendação'],
    'O número pode variar conforme a vulnerabilidade do território.', PNAB),
  s.tf('sus-12', 3, 'Pela PNAB 2017, cada agente comunitário de saúde acompanha no máximo 750 pessoas.', true,
    'Em áreas de risco e vulnerabilidade, recomenda-se 100% de cobertura por ACS.', PNAB),
  s.mc('sus-13', 2, 'Em quanto tempo deve ser feita a notificação compulsória IMEDIATA?', ['Em até 24 horas', 'Em até 7 dias', 'Em até 30 dias', 'Somente após confirmação laboratorial'],
    'A notificação semanal é feita em até 7 dias. Suspeita já basta para notificar.', 'Ministério da Saúde, Portaria de Consolidação nº 4/2017 (notificação compulsória).'),
  s.mc('sus-14', 1, 'Em qual sistema são registradas as doenças de notificação compulsória?', ['SINAN', 'Notivisa', 'SIM', 'SINASC'],
    'SIM registra óbitos; SINASC, nascidos vivos; Notivisa, eventos adversos.', 'Ministério da Saúde, Sistema de Informação de Agravos de Notificação.'),
];
