import type { Questao } from '../../types';
import { criar } from './criar';

const PNSP = 'Portaria MS nº 529/2013 (Programa Nacional de Segurança do Paciente).';
const RDC36 = 'ANVISA, RDC nº 36/2013 (ações para a segurança do paciente).';
const METAS = 'Ministério da Saúde/ANVISA, protocolos básicos de segurança do paciente; OMS, metas internacionais.';
const CIR = 'OMS, Cirurgia Segura Salva Vidas; Ministério da Saúde, Protocolo para Cirurgia Segura (2013).';
const LPP = 'Ministério da Saúde/ANVISA, Protocolo para prevenção de úlcera (lesão) por pressão (2013).';
const QUEDA = 'Ministério da Saúde/ANVISA, Protocolo de prevenção de quedas (2013).';
const OMS = 'OMS, Classificação Internacional para a Segurança do Paciente (ICPS).';
const s = criar('seguranca-paciente');

export const SEGURANCA_PACIENTE: Questao[] = [
  s.ord('sp-01', 2, 'Ordene as 6 metas de segurança do paciente.', [
    'Identificar corretamente o paciente',
    'Melhorar a comunicação entre profissionais',
    'Segurança na prescrição, uso e administração de medicamentos',
    'Cirurgia segura: local, procedimento e paciente corretos',
    'Higienizar as mãos para evitar infecções',
    'Reduzir o risco de quedas e lesões por pressão',
  ], 'A primeira meta é a identificação correta, base de todas as outras.', METAS),
  s.mc('sp-02', 1, 'Qual norma instituiu o Programa Nacional de Segurança do Paciente?', ['Portaria MS 529/2013', 'RDC ANVISA 36/2013', 'Lei 7.498/1986', 'Resolução COFEN 564/2017'],
    'A Portaria 529/2013 criou o PNSP; a RDC 36/2013 tornou obrigatório o Núcleo de Segurança do Paciente.', PNSP),
  s.mc('sp-03', 2, 'Qual norma obriga os serviços de saúde a ter um Núcleo de Segurança do Paciente (NSP)?', ['RDC ANVISA 36/2013', 'Portaria MS 529/2013', 'NR-32', 'RDC ANVISA 222/2018'],
    'A RDC 36/2013 institui o NSP e a notificação de eventos adversos.', RDC36),
  s.mc('sp-04', 2, 'Em quanto tempo deve ser notificado um evento adverso que evoluiu para óbito?', ['Até 72 horas', 'Até 24 horas', 'Até 7 dias', 'Até 15 dias'],
    'Pela RDC 36/2013, óbitos por evento adverso são notificados em até 72 horas após o ocorrido.', RDC36),
  s.mc('sp-05', 2, 'A técnica percebe que a medicação era de outro paciente ANTES de administrá-la. Como se classifica?', ['Near miss (quase erro)', 'Evento adverso', 'Incidente sem dano', 'Circunstância de risco sem incidente'],
    'Near miss é o incidente que não chegou ao paciente. Incidente sem dano atinge o paciente sem causar dano; evento adverso causa dano.', OMS),
  s.lac('sp-06', 1, 'Incidente que resulta em dano ao paciente é chamado de ____.', ['evento adverso', 'near miss', 'circunstância notificável', 'quase erro'],
    'Evento adverso é o incidente com dano.', RDC36),
  s.ord('sp-07', 2, 'Ordene as 3 fases do checklist de cirurgia segura.', ['Antes da indução anestésica', 'Antes da incisão cirúrgica', 'Antes de o paciente sair da sala'],
    'Em inglês: sign in, time out e sign out.', CIR),
  s.par('sp-08', 2, 'Associe as letras da comunicação SBAR.', [
    ['S', 'Situação'],
    ['B', 'Breve histórico'],
    ['A', 'Avaliação'],
    ['R', 'Recomendação'],
  ], 'O SBAR organiza passagens de plantão e contatos com o médico.', 'Institute for Healthcare Improvement, ferramenta SBAR.'),
  s.tf('sp-09', 1, 'A identificação do paciente deve ser feita na admissão e mantida durante toda a permanência no serviço.', true,
    'A pulseira deve estar legível e conferida antes de todo cuidado, exame ou medicação.', 'Ministério da Saúde/ANVISA, Protocolo de identificação do paciente (2013).'),
  s.tf('sp-10', 1, 'Na cultura de segurança, o foco é encontrar e punir quem errou.', false,
    'O foco é aprender com o erro e corrigir as falhas do sistema, sem cultura punitiva.', PNSP),
  s.mc('sp-11', 2, 'O que o modelo do "queijo suíço" de James Reason explica?', [
    'Danos ocorrem quando falhas em várias barreiras se alinham',
    'Erros acontecem por culpa de um único profissional',
    'Toda falha de processo leva a um evento adverso',
    'Protocolos aumentam o risco de erro',
  ], 'Cada barreira tem "furos"; o dano acontece quando os furos se alinham. Por isso se criam várias barreiras.', 'Reason J., Human error: models and management, BMJ, 2000.'),
  s.mc('sp-12', 1, 'Qual medida ajuda a prevenir quedas no hospital?', [
    'Cama baixa e travada, com a campainha ao alcance',
    'Manter grades abaixadas em paciente agitado',
    'Deixar o paciente sedado à noite',
    'Restringir a ida ao banheiro sem avaliar',
  ], 'Também ajudam: boa iluminação, calçado antiderrapante, piso seco e acompanhar ao banheiro quem tem risco.', QUEDA),
  s.tf('sp-13', 2, 'O risco de lesão por pressão (escala de Braden) deve ser avaliado na admissão e reavaliado diariamente.', true,
    'A reavaliação também é feita se o quadro do paciente mudar.', LPP),
  s.tf('sp-14', 2, 'Ao receber um resultado crítico por telefone, quem recebe deve anotar e ler de volta a informação para confirmar.', true,
    'A leitura de volta (read-back) evita erros de comunicação verbal.', METAS),
  s.mc('sp-15', 2, 'Em que sistema da ANVISA os eventos adversos são notificados?', ['Notivisa', 'SINAN', 'DATASUS', 'e-SUS AB'],
    'O SINAN é para doenças de notificação compulsória; o Notivisa, para eventos adversos e queixas técnicas.', RDC36),
];

const LEI = 'Lei nº 7.498/1986 (exercício da enfermagem).';
const DEC = 'Decreto nº 94.406/1987 (regulamenta a Lei 7.498/1986).';
const CEPE = 'Resolução COFEN nº 564/2017 (Código de Ética dos Profissionais de Enfermagem).';
const e = criar('etica-legislacao');

export const ETICA: Questao[] = [
  e.mc('et-01', 1, 'Qual lei regulamenta o exercício da enfermagem no Brasil?', ['Lei 7.498/1986', 'Lei 8.080/1990', 'Lei 5.905/1973', 'Lei 14.434/2022'],
    'A 8.080/1990 é a Lei Orgânica do SUS; a 5.905/1973 criou o COFEN e os CORENs; a 14.434/2022 é a do piso salarial.', LEI),
  e.mc('et-02', 1, 'Qual lei criou o COFEN e os Conselhos Regionais de Enfermagem?', ['Lei 5.905/1973', 'Lei 7.498/1986', 'Decreto 94.406/1987', 'Lei 8.142/1990'],
    'A Lei 5.905/1973 dispõe sobre a criação dos Conselhos Federal e Regionais de Enfermagem.', 'Lei nº 5.905/1973.'),
  e.mc('et-03', 2, 'Qual norma regulamenta a Lei 7.498/1986?', ['Decreto 94.406/1987', 'Resolução COFEN 564/2017', 'Lei 5.905/1973', 'Portaria 529/2013'],
    'O decreto detalha as atribuições de cada categoria.', DEC),
  e.mc('et-04', 1, 'Pela Lei 7.498/1986, qual atividade é privativa do enfermeiro?', ['Prescrição da assistência de enfermagem', 'Administração de medicamentos', 'Verificação de sinais vitais', 'Curativos simples'],
    'Também são privativas a consulta de enfermagem e os cuidados a pacientes graves com risco de vida.', LEI),
  e.tf('et-05', 1, 'Cuidados diretos de enfermagem a pacientes graves com risco de vida são privativos do enfermeiro.', true,
    'Assim como os cuidados de maior complexidade técnica, que exigem base científica e decisões imediatas.', LEI),
  e.tf('et-06', 2, 'Em instituições de saúde, as atividades de técnicos e auxiliares de enfermagem só podem ser feitas sob orientação e supervisão do enfermeiro.', true,
    'Art. 15 da Lei 7.498/1986.', LEI),
  e.mc('et-07', 2, 'Quem exerce a enfermagem, segundo a Lei 7.498/1986?', [
    'Enfermeiro, técnico de enfermagem, auxiliar de enfermagem e parteira',
    'Somente enfermeiro e técnico de enfermagem',
    'Enfermeiro, técnico, auxiliar e cuidador de idosos',
    'Enfermeiro, técnico e agente comunitário de saúde',
  ], 'Art. 2º: a enfermagem é exercida privativamente por essas quatro categorias, respeitados os graus de habilitação.', LEI),
  e.mc('et-08', 1, 'Qual resolução aprovou o Código de Ética dos Profissionais de Enfermagem em vigor?', ['COFEN 564/2017', 'COFEN 311/2007', 'COFEN 736/2024', 'COFEN 358/2009'],
    'A 564/2017 substituiu o código anterior, a 311/2007.', CEPE),
  e.mc('et-09', 2, 'Qual destas NÃO é uma penalidade do Código de Ética de Enfermagem?', ['Prisão', 'Advertência verbal', 'Multa', 'Cassação do direito ao exercício profissional'],
    'As penalidades são: advertência verbal, multa, censura, suspensão e cassação. Prisão só pode vir da Justiça comum.', CEPE),
  e.mc('et-10', 2, 'Em que situação o profissional pode revelar um fato sigiloso?', [
    'Em casos previstos em lei, por ordem judicial ou com consentimento escrito do paciente',
    'Sempre que um familiar pedir',
    'Quando um colega de outro setor perguntar',
    'Após a alta, o sigilo deixa de valer',
  ], 'O sigilo vale mesmo após a morte do paciente; as exceções estão no Código de Ética.', CEPE),
  e.tf('et-11', 2, 'O profissional pode recusar uma atividade que não seja de sua competência técnica, científica, ética e legal, ou que não ofereça segurança.', true,
    'É um direito previsto no Código de Ética.', CEPE),
  e.tf('et-12', 2, 'É proibido administrar medicamentos sem conhecer a indicação, a ação, a via e os riscos.', true,
    'Proibição prevista no Código de Ética, respeitado o grau de formação de cada profissional.', CEPE),
  e.tf('et-13', 1, 'Errou uma anotação no prontuário de papel? Pode usar corretivo para deixar o registro limpo.', false,
    'Nunca use corretivo nem rasure. Risque com um traço, deixando legível, e registre a correção (por exemplo, com "digo").', 'COFEN, Guia de recomendações para registros de enfermagem no prontuário do paciente.'),
  e.mc('et-14', 1, 'O que toda anotação de enfermagem precisa ter?', [
    'Data, hora, assinatura e número do COREN',
    'Apenas a rubrica do profissional',
    'Apenas o horário',
    'Carimbo do hospital',
  ], 'A anotação identifica quem fez, quando e o que foi feito.', 'Resolução COFEN nº 545/2017 (anotação e uso de número de inscrição).'),
  e.par('et-15', 2, 'Associe cada tipo de culpa à definição.', [
    ['Negligência', 'Omissão ou falta de cuidado devido'],
    ['Imprudência', 'Agir de forma precipitada, sem cautela'],
    ['Imperícia', 'Falta de habilidade técnica para o ato'],
  ], 'Ex.: não elevar as grades (negligência); acelerar uma infusão por conta própria (imprudência); fazer procedimento sem saber a técnica (imperícia).', 'Código Penal brasileiro, art. 18 (crime culposo).'),
  e.mc('et-16', 3, 'Após o último registro, por quanto tempo, no mínimo, o prontuário deve ser guardado antes de poder ser eliminado?', ['20 anos', '5 anos', '10 anos', '50 anos'],
    'A Lei 13.787/2018 fixa o prazo mínimo de 20 anos a partir do último registro.', 'Lei nº 13.787/2018 (digitalização e guarda de prontuários).'),
  e.mc('et-17', 3, 'Pela Lei 14.434/2022, o piso do técnico de enfermagem corresponde a que parte do piso do enfermeiro?', ['70%', '50%', '80%', '100%'],
    'Técnico: 70%; auxiliar e parteira: 50% do piso do enfermeiro.', 'Lei nº 14.434/2022 (piso salarial da enfermagem).'),
  e.tf('et-18', 1, 'A consulta de enfermagem é privativa do enfermeiro.', true,
    'Prevista no art. 11 da Lei 7.498/1986.', LEI),
  e.tf('et-19', 3, 'Como integrante da equipe, o enfermeiro pode prescrever medicamentos estabelecidos em programas de saúde pública e em rotina aprovada pela instituição.', true,
    'Art. 11, II, da Lei 7.498/1986.', LEI),
];
