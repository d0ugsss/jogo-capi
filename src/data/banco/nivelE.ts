import type { Questao } from '../../types';
import { criar } from './criar';

/* ---------------- UTI ---------------- */

const IRAS = 'ANVISA, Medidas de prevenção de infecção relacionada à assistência à saúde (2017).';
const PADIS = 'SCCM, Diretriz PADIS: dor, agitação e sedação, delirium, imobilidade e sono em UTI (2018).';
const VM = 'ATS/ESICM/SCCM, Diretriz de ventilação mecânica na SDRA (2017); ARDS Network.';
const ME = 'CFM, Resolução nº 2.173/2017; Lei nº 9.434/1997 (transplantes).';
const GASO = 'Gasometria arterial: valores de referência e interpretação ácido-base.';
const u = criar('uti');

export const UTI: Questao[] = [
  u.mc('uti-01', 1, 'Qual elevação da cabeceira é recomendada para prevenir pneumonia associada à ventilação mecânica?', ['30 a 45 graus', '0 grau', '90 graus', '10 graus'],
    'Reduz a aspiração de secreções. Faz parte do pacote de prevenção da PAV.', IRAS),
  u.mc('uti-02', 2, 'Qual faixa de pressão do balonete (cuff) da cânula endotraqueal é recomendada?', ['25 a 30 cmH2O', '5 a 10 cmH2O', '40 a 50 cmH2O', '60 a 80 cmH2O'],
    'Pressão baixa deixa secreção descer para o pulmão; alta lesa a traqueia. Meça com cuffômetro.', IRAS),
  u.tf('uti-03', 2, 'Na inserção do cateter venoso central, a antissepsia da pele recomendada é com clorexidina alcoólica acima de 0,5%.', true,
    'Junto com barreira máxima (gorro, máscara, avental, luvas e campo estéreis amplos).', IRAS),
  u.tf('uti-04', 2, 'A veia femoral é o sítio preferido para cateter venoso central em adultos, por ter menor risco de infecção.', false,
    'A femoral tem mais risco de infecção e trombose. Em adultos, prefere-se a subclávia, conforme o caso.', IRAS),
  u.mc('uti-05', 1, 'Na escala RASS, o que significa nota 0?', ['Alerta e calmo', 'Sedação profunda', 'Agitação extrema', 'Sem resposta à voz'],
    'A RASS vai de +4 (combativo) a −5 (não desperta).', PADIS),
  u.mc('uti-06', 3, 'Qual a meta de sedação geralmente recomendada para adultos em ventilação mecânica?', ['Sedação leve (RASS entre 0 e −2)', 'RASS −5 em todos', 'RASS +2', 'Sem analgesia nem sedação'],
    'Sedação leve reduz tempo de ventilação e de UTI. Primeiro trate a dor (analgesia primeiro).', PADIS),
  u.mc('uti-07', 2, 'Qual instrumento avalia delirium em paciente de UTI, mesmo intubado?', ['CAM-ICU', 'NIHSS', 'Escala de Morse', 'Escala de Braden'],
    'O CAM-ICU usa tarefas não verbais, como apertar a mão.', PADIS),
  u.par('uti-08', 2, 'Gasometria arterial: associe ao valor normal.', [
    ['pH', '7,35 a 7,45'],
    ['PaCO2', '35 a 45 mmHg'],
    ['HCO3−', '22 a 26 mEq/L'],
    ['PaO2', '80 a 100 mmHg'],
  ], 'Comece pelo pH (acidose ou alcalose) e veja se a PaCO2 ou o bicarbonato explica a alteração.', GASO),
  u.mc('uti-09', 3, 'Gasometria: pH 7,25; PaCO2 60 mmHg; HCO3− 25 mEq/L. Qual o distúrbio?', ['Acidose respiratória', 'Acidose metabólica', 'Alcalose respiratória', 'Alcalose metabólica'],
    'pH baixo com CO2 alto e bicarbonato normal: o problema é a ventilação (retenção de CO2).', GASO),
  u.mc('uti-10', 3, 'Gasometria: pH 7,22; PaCO2 25 mmHg; HCO3− 10 mEq/L. Qual o distúrbio?', ['Acidose metabólica com compensação respiratória', 'Acidose respiratória', 'Alcalose metabólica', 'Gasometria normal'],
    'pH e bicarbonato baixos; o pulmão compensa eliminando CO2 (respiração rápida e profunda).', GASO),
  { ...u.calc('uti-11', 3, 'Peso predito de mulher = 45,5 + 0,91 × (altura em cm − 152,4). Qual o peso predito de uma mulher de 162 cm?', 54.24, 'kg',
    '45,5 + 0,91 × 9,6 = 54,2 kg. Com 6 mL/kg, o volume corrente seria cerca de 325 mL.', VM, 0.3), mostrar: '≈ 54,2 kg' },
  u.tf('uti-12', 3, 'Na SDRA, a ventilação protetora usa volume corrente de cerca de 6 mL/kg do peso REAL do paciente.', false,
    'É pelo peso PREDITO, calculado pela altura e pelo sexo. O pulmão não cresce com o peso.', VM),
  u.mc('uti-13', 3, 'Na SDRA moderada a grave, por quanto tempo por dia se recomenda a posição prona?', ['Mais de 12 horas', '30 minutos', '2 horas', 'Só durante o banho'],
    'Sessões longas melhoram a oxigenação e reduziram a mortalidade nos estudos.', VM),
  u.mc('uti-14', 2, 'Onde se posiciona o zero do transdutor da pressão arterial invasiva?', [
    'No eixo flebostático: 4º espaço intercostal, linha axilar média',
    'Na altura do ombro',
    'Na altura do umbigo',
    'Na cabeceira da cama',
  ], 'Transdutor fora do eixo dá leitura falsa: acima, PA falsamente baixa; abaixo, falsamente alta.', 'Ministério da Saúde/AMIB, monitorização hemodinâmica invasiva.'),
  u.mc('uti-15', 2, 'Qual o valor normal do CO2 ao final da expiração (capnografia, EtCO2) no adulto?', ['35 a 45 mmHg', '5 a 10 mmHg', '60 a 80 mmHg', '90 a 100 mmHg'],
    'A capnografia também confirma a posição do tubo e mostra a qualidade da RCP.', 'American Heart Association, Diretrizes de RCP e ACE 2025.'),
  u.tf('uti-16', 2, 'A suspeita de morte encefálica deve ser notificada à Central de Transplantes, independentemente da decisão sobre doação.', true,
    'A notificação é obrigatória por lei. A conversa com a família sobre doação vem depois, com equipe preparada.', ME),
  u.mc('uti-17', 3, 'Pela Resolução CFM 2.173/2017, o diagnóstico de morte encefálica inclui:', [
    'Dois exames clínicos por médicos diferentes, teste de apneia e exame complementar',
    'Apenas um eletroencefalograma',
    'Somente a avaliação da enfermagem',
    'Glasgow 3 por 1 hora',
  ], 'Antes disso, é preciso cumprir pré-requisitos, como causa conhecida e ausência de hipotermia e de sedação.', ME),
  { ...u.calc('uti-18', 3, 'Norepinefrina 16 mcg/mL correndo a 15 mL/h, em paciente de 80 kg. Qual a dose em mcg/kg/min?', 0.05, 'mcg/kg/min',
    '15 × 16 = 240 mcg/h; ÷ 60 = 4 mcg/min; ÷ 80 kg = 0,05 mcg/kg/min.', 'Cálculo de drogas vasoativas: mcg/kg/min = (mL/h × mcg/mL) ÷ 60 ÷ peso.', 0.001), mostrar: '0,05 mcg/kg/min' },
  u.tf('uti-19', 1, 'Durante a infusão de dieta enteral, a cabeceira deve ficar elevada.', true,
    'Reduz o risco de refluxo e broncoaspiração.', 'ASPEN/SCCM, Diretriz de terapia nutricional no adulto crítico (2016).'),
  u.mc('uti-20', 2, 'Como prevenir lesão por pressão no rosto do paciente em posição prona?', [
    'Proteger os pontos de apoio com coxins e espumas e alternar a posição da cabeça periodicamente',
    'Apoiar o rosto direto no colchão',
    'Não mexer no paciente durante toda a prona',
    'Massagear as áreas avermelhadas',
  ], 'Testa, queixo, maçãs do rosto, joelhos e tórax são os pontos mais atingidos na prona.', 'NPIAP/EPUAP/PPPIA, Diretriz internacional de prevenção e tratamento de lesões por pressão (2019).'),
];

/* ---------------- Saúde mental ---------------- */

const REFORMA = 'Lei nº 10.216/2001 (proteção e direitos das pessoas com transtornos mentais).';
const RAPS = 'Ministério da Saúde, Rede de Atenção Psicossocial (Portaria nº 3.088/2011).';
const SUIC = 'Lei nº 13.819/2019; Ministério da Saúde, Lista nacional de notificação compulsória.';
const COM = 'Stefanelli MC, Comunicação com o paciente: teoria e ensino.';
const ALCOOL = 'Associação Brasileira de Psiquiatria/AMB, Projeto Diretrizes: abuso e dependência do álcool (2012).';
const sm = criar('saude-mental');

export const SAUDE_MENTAL: Questao[] = [
  sm.mc('sm-01', 1, 'Qual lei redirecionou a assistência em saúde mental no Brasil para serviços comunitários?', ['Lei 10.216/2001', 'Lei 8.080/1990', 'Lei 7.498/1986', 'Lei 9.656/1998'],
    'É a lei da Reforma Psiquiátrica: a internação só acontece quando os recursos fora do hospital forem insuficientes.', REFORMA),
  sm.par('sm-02', 2, 'Associe o tipo de internação psiquiátrica à definição.', [
    ['Voluntária', 'Com o consentimento do paciente'],
    ['Involuntária', 'Sem o consentimento, a pedido de terceiro'],
    ['Compulsória', 'Determinada pela Justiça'],
  ], 'Toda internação exige laudo médico que justifique.', REFORMA),
  sm.tf('sm-03', 3, 'A internação involuntária deve ser comunicada ao Ministério Público Estadual em até 72 horas.', true,
    'O mesmo vale para a alta.', REFORMA),
  sm.par('sm-04', 2, 'Associe o serviço da Rede de Atenção Psicossocial ao seu público.', [
    ['CAPS AD', 'Pessoas com problemas pelo uso de álcool e outras drogas'],
    ['CAPSi', 'Crianças e adolescentes'],
    ['CAPS III', 'Atendimento 24 horas, com acolhimento noturno'],
  ], 'A atenção básica também faz parte da rede e acompanha a maior parte dos casos.', RAPS),
  sm.tf('sm-05', 1, 'Perguntar diretamente sobre ideias de suicídio aumenta o risco de a pessoa tentar.', false,
    'Perguntar com calma e sem julgamento abre espaço para a pessoa falar e buscar ajuda.', 'Organização Mundial da Saúde, LIVE LIFE: prevenção do suicídio (2021).'),
  sm.mc('sm-06', 2, 'Em quanto tempo a tentativa de suicídio deve ser notificada à vigilância do município?', ['Imediatamente, em até 24 horas', 'Em até 30 dias', 'Só se a pessoa morrer', 'Não é de notificação'],
    'A notificação imediata permite que a rede faça o acompanhamento rápido da pessoa.', SUIC),
  sm.lac('sm-07', 1, 'O CVV (Centro de Valorização da Vida) atende de graça, 24 horas, pelo número ____.', ['188', '192', '190', '136'],
    'Também atende por chat e e-mail. Em risco imediato, acione o SAMU (192).', 'Centro de Valorização da Vida (CVV).'),
  sm.mc('sm-08', 2, 'Paciente agitado e ameaçador na enfermaria. Qual a primeira abordagem?', [
    'Desescalada verbal: falar com calma, ouvir e oferecer escolhas, com a equipe por perto',
    'Contenção mecânica imediata',
    'Medicação sem avisar o paciente',
    'Deixá-lo sozinho trancado no quarto',
  ], 'Contenção e medicação vêm depois, se a desescalada não funcionar e houver risco.', 'NICE NG10, Violence and aggression: short-term management (2015).'),
  sm.tf('sm-09', 2, 'Na contenção mecânica, o paciente deve ser monitorado de perto, com registro do motivo, da duração e das condições dele.', true,
    'É medida de exceção, pelo menor tempo possível, com prescrição e cuidado com circulação, pele e hidratação.', 'COFEN, Resolução nº 427/2012 (contenção mecânica).'),
  sm.mc('sm-10', 3, 'Paciente em uso de lítio tem vômitos, diarreia, tremor grosseiro e confusão. Qual a suspeita?', ['Intoxicação por lítio', 'Síndrome de abstinência', 'Efeito esperado do início do tratamento', 'Crise de ansiedade'],
    'O lítio tem faixa terapêutica estreita. Desidratação, diuréticos e anti-inflamatórios aumentam o nível no sangue.', 'CANMAT/ISBD, Diretriz de transtorno bipolar (2018).'),
  sm.mc('sm-11', 3, 'Febre alta, rigidez muscular intensa, alteração da consciência e instabilidade autonômica após iniciar antipsicótico. Qual a hipótese?', [
    'Síndrome neuroléptica maligna',
    'Síndrome serotoninérgica',
    'Intoxicação por lítio',
    'Abstinência alcoólica',
  ], 'É emergência: suspender o antipsicótico, resfriar, hidratar e acionar a equipe. A CPK costuma subir muito.', 'Berman BD, Neuroleptic malignant syndrome: a review for neurohospitalists (2011).'),
  sm.tf('sm-12', 2, 'Na abstinência alcoólica, a tiamina deve ser dada antes da glicose, para prevenir a encefalopatia de Wernicke.', true,
    'Glicose sem tiamina pode precipitar a encefalopatia em quem tem deficiência.', ALCOOL),
  sm.mc('sm-13', 2, 'Quanto tempo após a última dose de álcool o delirium tremens costuma aparecer?', ['Entre 48 e 72 horas', 'Em 1 hora', 'Depois de 2 semanas', 'Só após 1 mês'],
    'Atenção ao paciente internado por outro motivo que bebe muito: a abstinência começa no hospital.', ALCOOL),
  sm.mc('sm-14', 2, 'Qual escala avalia a gravidade da abstinência alcoólica?', ['CIWA-Ar', 'RASS', 'Glasgow', 'Braden'],
    'Avalia sintomas como tremor, sudorese, ansiedade, agitação e alucinações.', ALCOOL),
  sm.mc('sm-15', 2, 'Qual destas é uma atitude de comunicação terapêutica?', [
    'Escuta ativa, com perguntas abertas e sem julgamento',
    'Dar conselhos prontos e mudar de assunto',
    'Dizer "isso não é nada, vai passar"',
    'Discutir para corrigir as ideias delirantes',
  ], 'Acolher a emoção e deixar a pessoa falar é a base do cuidado em saúde mental.', COM),
  sm.tf('sm-16', 2, 'Diante de um delírio, a enfermagem deve discutir com o paciente para convencê-lo de que a ideia é falsa.', false,
    'Não confronte nem reforce o delírio: acolha a emoção, traga para a realidade de forma simples e mantenha a segurança.', COM),
];

/* ---------------- Mais questões para temas já abertos ---------------- */

const SSC = 'Surviving Sepsis Campaign, diretrizes internacionais 2026 (Critical Care Medicine).';
const CHOQUE = 'Vincent JL, De Backer D. Circulatory shock. N Engl J Med (2013).';
const se = criar('sepse-choque');

export const SEPSE_2: Questao[] = [
  se.mc('sep-12', 1, 'O choque séptico é de que tipo?', ['Distributivo', 'Hipovolêmico', 'Cardiogênico', 'Obstrutivo'],
    'A vasodilatação faz o sangue se "distribuir" mal, mesmo com volume no corpo.', CHOQUE),
  se.par('sep-13', 3, 'Associe o tipo de choque a um exemplo.', [
    ['Hipovolêmico', 'Hemorragia digestiva volumosa'],
    ['Cardiogênico', 'Infarto extenso'],
    ['Obstrutivo', 'Tamponamento cardíaco'],
    ['Distributivo', 'Anafilaxia'],
  ], 'Saber o tipo de choque orienta o tratamento: volume, inotrópico, desobstrução ou vasopressor.', CHOQUE),
  se.tf('sep-14', 2, 'Se o lactato inicial estiver alto, ele deve ser dosado de novo para guiar a reanimação.', true,
    'A queda do lactato indica melhora da perfusão.', SSC),
  se.mc('sep-15', 3, 'Qual destes NÃO é sinal de hipoperfusão?', ['Enchimento capilar de 2 segundos', 'Pele mosqueada', 'Oligúria', 'Lactato de 4 mmol/L'],
    'Enchimento capilar de até 3 segundos é normal.', SSC),
  se.tf('sep-16', 2, 'Na sepse, a diurese ajuda a avaliar a perfusão; a meta costuma ser de pelo menos 0,5 mL/kg/h.', true,
    'Registre a diurese de hora em hora no paciente instável.', SSC),
  { ...se.calc('sep-17', 2, 'Paciente de 70 kg com diurese de 20 mL na última hora. Quanto dá em mL/kg/h?', 0.29, 'mL/kg/h',
    '20 ÷ 70 ≈ 0,29 mL/kg/h: abaixo de 0,5, sinal de hipoperfusão.', SSC, 0.02), mostrar: '≈ 0,29 mL/kg/h' },
];

const TB = 'Ministério da Saúde, Manual de recomendações para o controle da tuberculose no Brasil, 2ª ed. (2019).';
const ISOL = 'ANVISA, Precauções e isolamento; CDC, Guideline for isolation precautions (2007).';
const GVS = 'Ministério da Saúde, Guia de Vigilância em Saúde, 6ª ed. (2024).';
const tr = criar('transmissiveis');

export const TRANSMISSIVEIS_2: Questao[] = [
  tr.mc('trm-01', 1, 'Na população geral, quem é considerado sintomático respiratório para investigar tuberculose?', ['Quem tem tosse por 3 semanas ou mais', 'Quem tem tosse há 2 dias', 'Quem teve febre por 1 dia', 'Quem tem coriza'],
    'Em populações vulneráveis (como pessoas privadas de liberdade ou em situação de rua), investiga-se tosse de qualquer duração.', TB),
  tr.par('trm-02', 2, 'Associe a precaução à doença.', [
    ['Aerossóis (máscara PFF2/N95)', 'Tuberculose pulmonar'],
    ['Gotículas (máscara cirúrgica)', 'Meningite meningocócica'],
    ['Contato (luvas e avental)', 'Bactéria multirresistente (ex.: KPC)'],
  ], 'A higiene das mãos vale para todas, junto com as precauções-padrão.', ISOL),
  tr.tf('trm-03', 2, 'Sarampo e varicela também exigem precaução para aerossóis.', true,
    'Quarto privativo, de preferência com pressão negativa, e máscara PFF2/N95 para quem entra.', ISOL),
  tr.tf('trm-04', 2, 'Para Clostridioides difficile, a higiene das mãos com álcool gel é suficiente.', false,
    'Os esporos resistem ao álcool: lave as mãos com água e sabão, além da precaução de contato.', ISOL),
  tr.mc('trm-05', 2, 'Qual o tratamento de escolha para sífilis na gestante?', ['Penicilina benzatina', 'Azitromicina', 'Ceftriaxona', 'Doxiciclina'],
    'Só a penicilina benzatina trata o feto e evita a sífilis congênita. A parceria também deve ser tratada.', 'Ministério da Saúde, PCDT para atenção integral às pessoas com IST (2022).'),
  tr.tf('trm-06', 3, 'No Tratamento Diretamente Observado (TDO) da tuberculose, um profissional acompanha a pessoa tomando os medicamentos.', true,
    'Aumenta a adesão e a cura, e reduz o abandono e a resistência.', TB),
  tr.mc('trm-07', 2, 'Mordedura de cão: qual o primeiro cuidado com a ferida?', ['Lavar com bastante água e sabão', 'Suturar logo para fechar', 'Passar pomada e cobrir', 'Não mexer na ferida'],
    'A lavagem reduz muito o risco de raiva. Depois, avalia-se a profilaxia (vacina e, se preciso, soro).', GVS),
  tr.mc('trm-08', 2, 'Como é tratada a hanseníase?', ['Poliquimioterapia (PQT), oferecida pelo SUS', 'Só repouso', 'Antibiótico por 3 dias', 'Cirurgia'],
    'Com o início do tratamento, a pessoa deixa de transmitir. Os contatos também são avaliados.', 'Ministério da Saúde, PCDT Hanseníase (2022).'),
  tr.tf('trm-09', 1, 'Na leptospirose, a exposição típica é o contato com água ou lama de enchente.', true,
    'A bactéria vem da urina de ratos. Pergunte sobre enchentes e limpeza de esgoto nos 30 dias anteriores.', GVS),
];

const AHA = 'AHA 2025 e ERC 2025, Diretrizes de RCP e atendimento cardiovascular de emergência.';
const pc = criar('pcr-rcp');

export const PCR_2: Questao[] = [
  pc.mc('pcr-11', 1, 'Qual a frequência das compressões torácicas no adulto?', ['100 a 120 por minuto', '60 a 80 por minuto', '140 a 160 por minuto', '30 por minuto'],
    'Compressões fortes e rápidas, com retorno total do tórax e o mínimo de interrupções.', AHA),
  pc.mc('pcr-12', 1, 'Qual a profundidade das compressões no adulto?', ['Pelo menos 5 cm, sem passar de 6 cm', '2 a 3 cm', '8 a 10 cm', '1 cm'],
    'Comprimir pouco não gera fluxo; demais aumenta as lesões.', AHA),
  pc.mc('pcr-13', 2, 'Quais ritmos de parada são chocáveis?', ['Fibrilação ventricular e taquicardia ventricular sem pulso', 'Assistolia e atividade elétrica sem pulso', 'Só assistolia', 'Todos'],
    'Nos não chocáveis, o foco é RCP de qualidade, adrenalina e busca das causas reversíveis.', AHA),
  pc.mc('pcr-14', 2, 'Na PCR do adulto, qual a dose de adrenalina e o intervalo?', ['1 mg a cada 3 a 5 minutos', '0,1 mg a cada 10 minutos', '5 mg em dose única', '1 mg a cada 30 segundos'],
    'Nos ritmos não chocáveis, dê assim que possível.', AHA),
  pc.mc('pcr-15', 3, 'Fibrilação ventricular que persiste após os choques: qual a primeira dose de amiodarona?', ['300 mg em bolus', '150 mg em 24 horas', '50 mg', '1 g'],
    'A segunda dose, se necessária, é de 150 mg.', AHA),
  pc.tf('pcr-16', 2, 'A cada 2 minutos de RCP, checa-se o ritmo e troca-se quem faz as compressões.', true,
    'O cansaço reduz a qualidade das compressões, mesmo que o socorrista não perceba.', AHA),
  pc.tf('pcr-17', 3, 'Com via aérea avançada, as compressões são contínuas e se faz 1 ventilação a cada 6 segundos.', true,
    'São 10 ventilações por minuto, sem pausar as compressões.', AHA),
  pc.par('pcr-18', 3, 'Causas reversíveis da PCR: associe à conduta.', [
    ['Hipovolemia', 'Repor volume'],
    ['Hipóxia', 'Oxigenar e ventilar'],
    ['Tamponamento cardíaco', 'Pericardiocentese'],
    ['Pneumotórax hipertensivo', 'Descompressão torácica'],
  ], 'São os "5 H e 5 T". Procure e trate durante a RCP.', AHA),
];

const NANDA = 'NANDA International, Diagnósticos de enfermagem: definições e classificação 2024-2026.';
const REG = 'COFEN, Guia de recomendações para registro de enfermagem no prontuário do paciente (2016).';
const pe = criar('processo-enfermagem');

export const PROCESSO_2: Questao[] = [
  pe.mc('pe-12', 2, 'Qual destes é um diagnóstico de enfermagem (NANDA-I)?', ['Risco de quedas', 'Pneumonia', 'Diabetes mellitus tipo 2', 'Insuficiência cardíaca'],
    'Diagnóstico de enfermagem descreve a resposta humana a problemas de saúde, não a doença.', NANDA),
  pe.par('pe-13', 2, 'Associe a classificação ao que ela padroniza.', [
    ['NANDA-I', 'Diagnósticos de enfermagem'],
    ['NIC', 'Intervenções de enfermagem'],
    ['NOC', 'Resultados de enfermagem'],
  ], 'Usadas juntas, ligam o problema, o cuidado e o resultado esperado.', NANDA),
  pe.tf('pe-14', 2, 'No registro de enfermagem, "paciente passou bem a noite" é suficiente para ser breve.', false,
    'O registro deve ser objetivo: o que foi observado, o que foi feito e a resposta do paciente, com data, hora e identificação.', REG),
  pe.tf('pe-15', 2, 'Erros no prontuário em papel podem ser corrigidos com corretivo ou rasura.', false,
    'Não use corretivo nem rasure. Faça um traço simples sobre o erro e escreva "digo" e o texto correto.', REG),
  pe.mc('pe-16', 3, 'No diagnóstico "Dor aguda relacionada a agente lesivo físico evidenciada por relato verbal de dor", o trecho "evidenciada por" traz:', [
    'As características definidoras',
    'O fator relacionado',
    'O resultado esperado',
    'A intervenção',
  ], 'Formato do diagnóstico com foco no problema: título + "relacionado a" (fator) + "evidenciado por" (características).', NANDA),
];
