import type { Questao } from '../../types';
import { criar } from './criar';

/* ---------------- Medicamentos de alta vigilância ---------------- */

const ISMP = 'ISMP Brasil, Medicamentos potencialmente perigosos de uso hospitalar: lista atualizada 2019.';
const PROT = 'Ministério da Saúde/ANVISA, Protocolo de segurança na prescrição, uso e administração de medicamentos (2013).';
const av = criar('alta-vigilancia');

export const ALTA_VIGILANCIA: Questao[] = [
  av.mc('av-01', 1, 'O que são medicamentos potencialmente perigosos (de alta vigilância)?', [
    'Os que têm maior risco de causar dano grave quando ocorre um erro',
    'Os mais caros do hospital',
    'Os que só o médico pode administrar',
    'Os que sempre causam reação alérgica',
  ], 'O erro com eles não é necessariamente mais comum, mas as consequências são mais graves.', ISMP),
  av.mc('av-02', 1, 'Qual destes é um medicamento potencialmente perigoso?', ['Insulina', 'Dipirona oral', 'Soro fisiológico 0,9% de 500 mL', 'Simeticona'],
    'Também: heparina, opioides, cloreto de potássio concentrado, quimioterápicos, sedativos e bloqueadores neuromusculares.', ISMP),
  av.mc('av-03', 2, 'Qual destes também está na lista de alta vigilância?', ['Cloreto de sódio hipertônico (acima de 0,9%)', 'Soro fisiológico 0,9%', 'Paracetamol oral', 'Vitamina C oral'],
    'O NaCl 20% concentrado precisa sempre ser diluído; aplicado puro, pode ser fatal.', ISMP),
  av.tf('av-04', 1, 'Para medicamentos de alta vigilância, recomenda-se a dupla checagem independente antes de administrar.', true,
    'Dois profissionais conferem separadamente prescrição, cálculo, dose, via e bomba, sem um influenciar o outro.', PROT),
  av.tf('av-05', 2, 'O cloreto de potássio concentrado deve ficar guardado livremente nos postos de enfermagem, para agilizar o preparo.', false,
    'A recomendação é retirá-lo das unidades e manter na farmácia, com rótulo de alerta, ou usar soluções já diluídas.', ISMP),
  av.tf('av-06', 2, 'Bloqueadores neuromusculares (como o rocurônio) só devem ser usados com suporte ventilatório disponível.', true,
    'Eles paralisam a musculatura respiratória. O rótulo deve alertar: "causa paralisia respiratória".', ISMP),
  av.tf('av-07', 1, 'A insulina deve ser medida em seringa própria de insulina, graduada em unidades.', true,
    'Seringas comuns em mL levam a erros de dose graves.', 'Sociedade Brasileira de Diabetes, Diretriz.'),
  av.tf('av-08', 2, 'Medicamentos de alta vigilância por via endovenosa contínua devem ser administrados em bomba de infusão.', true,
    'A bomba garante a vazão programada. Confira a programação a cada troca de plantão.', ISMP),
  av.mc('av-09', 2, 'Paciente em uso de morfina está muito sonolento, com FR de 7 irpm. Que antídoto deve estar disponível?', ['Naloxona', 'Flumazenil', 'Protamina', 'Atropina'],
    'Interrompa o opioide, estimule o paciente, ofereça O2 e acione a equipe.', ISMP),
  av.mc('av-10', 3, 'Por que o metotrexato oral para doenças não oncológicas está na lista de alta vigilância?', [
    'Porque a dose é semanal e o erro de dar todo dia pode ser fatal',
    'Porque só pode ser dado na veia',
    'Porque causa dependência',
    'Porque não pode ser dado a idosos',
  ], 'Deixe claro na prescrição e na orientação o dia da semana da dose.', ISMP),
  av.tf('av-11', 2, 'Quimioterápicos exigem preparo em área própria, com cabine de segurança biológica e EPI específico.', true,
    'Protege o profissional da exposição e o paciente da contaminação.', 'ANVISA, RDC nº 220/2004 (terapia antineoplásica).'),
  av.tf('av-12', 2, 'Glicose hipertônica (a partir de 20%) é considerada medicamento potencialmente perigoso.', true,
    'Erros de concentração podem causar hiperglicemia grave e lesão venosa.', ISMP),
];

/* ---------------- Trauma e queimados ---------------- */

const PHTLS = 'NAEMT, PHTLS: Atendimento Pré-Hospitalar ao Traumatizado.';
const QUEIM = 'Ministério da Saúde, Cartilha para tratamento de emergência das queimaduras (2012).';
const ISBI = 'ISBI, Practice Guidelines for Burn Care (2016).';
const t = criar('trauma-queimados');

export const TRAUMA: Questao[] = [
  t.ord('tra-01', 2, 'Ordene a avaliação primária do trauma (XABCDE).', [
    'X: hemorragia exsanguinante',
    'A: via aérea com restrição da coluna cervical',
    'B: respiração e ventilação',
    'C: circulação e outras hemorragias',
    'D: avaliação neurológica',
    'E: exposição e prevenção da hipotermia',
  ], 'O "X" foi incluído porque um sangramento grave mata antes de um problema de via aérea.', PHTLS),
  t.mc('tra-02', 2, 'Sangramento grave em membro que não para com compressão direta. Qual a conduta?', ['Aplicar torniquete acima do ferimento', 'Elevar o membro e esperar', 'Lavar com soro e aguardar', 'Aplicar gelo diretamente'],
    'O torniquete deve ser apertado até parar o sangramento. Anote o horário em que foi colocado.', PHTLS),
  t.tf('tra-03', 1, 'O horário de colocação do torniquete deve ser registrado.', true,
    'O tempo de isquemia orienta a equipe que receberá o paciente.', PHTLS),
  t.mc('tra-04', 2, 'Vítima de trauma com Glasgow 7. O que isso indica sobre a via aérea?', ['Necessidade de via aérea definitiva (intubação)', 'Que pode receber água pela boca', 'Que está apenas sonolenta, sem risco', 'Que deve sentar para respirar melhor'],
    'Glasgow igual ou menor que 8 indica que o paciente não protege a própria via aérea.', PHTLS),
  t.mc('tra-05', 3, 'Hipertensão arterial, bradicardia e respiração irregular após TCE formam qual tríade?', ['Tríade de Cushing', 'Tríade de Beck', 'Tríade de Virchow', 'Tríade de Charcot'],
    'Sinal de hipertensão intracraniana grave e risco de herniação. Beck é do tamponamento cardíaco.', PHTLS),
  t.mc('tra-06', 2, 'Como cuidar de uma parte do corpo amputada no trauma?', [
    'Envolver em compressa úmida, colocar em saco plástico e este sobre gelo',
    'Colocar diretamente no gelo',
    'Mergulhar em álcool',
    'Deixar exposta ao ar',
  ], 'O contato direto com o gelo lesa os tecidos e pode inviabilizar o reimplante.', PHTLS),
  t.tf('tra-07', 1, 'Na fratura exposta, o osso deve ser empurrado de volta para dentro antes do transporte.', false,
    'Cubra com curativo estéril (ou limpo) úmido, imobilize e não tente recolocar o osso.', PHTLS),
  t.par('tra-08', 2, 'Associe a profundidade da queimadura à aparência.', [
    ['Primeiro grau', 'Vermelhidão e dor, sem bolhas'],
    ['Segundo grau', 'Bolhas e muita dor'],
    ['Terceiro grau', 'Pele branca ou escura, seca e pouco dolorosa'],
  ], 'No terceiro grau, as terminações nervosas são destruídas, por isso dói pouco no centro da lesão.', QUEIM),
  t.mc('tra-09', 1, 'Qual o primeiro cuidado na queimadura térmica recente?', ['Resfriar com água corrente fria, sem gelo', 'Passar pasta de dente', 'Aplicar manteiga', 'Estourar as bolhas'],
    'Água corrente por cerca de 20 minutos reduz a profundidade da lesão. Gelo, pasta de dente e manteiga pioram.', ISBI),
  t.tf('tra-10', 1, 'Anéis, pulseiras e relógios devem ser retirados logo após a queimadura.', true,
    'O inchaço vem rápido e eles podem garrotear o membro.', QUEIM),
  t.mc('tra-11', 2, 'Qual sinal sugere queimadura de vias aéreas?', ['Pelos do nariz chamuscados, fuligem na boca e rouquidão', 'Bolha pequena no braço', 'Dor apenas na mão', 'Vermelhidão nas costas'],
    'Há risco de edema e obstrução da via aérea nas horas seguintes: avaliação imediata.', QUEIM),
  t.par('tra-12', 2, 'Regra dos 9 no adulto: associe a região à porcentagem.', [
    ['Cabeça e pescoço', '9%'],
    ['Cada membro superior', '9% cada'],
    ['Tronco anterior', '18%'],
    ['Cada membro inferior', '18% cada'],
    ['Períneo', '1%'],
  ], 'O tronco posterior também vale 18%. Total: 100%.', QUEIM),
  t.mc('tra-13', 1, 'Para estimar queimaduras pequenas e espalhadas, a palma da mão da vítima (com os dedos) equivale a quanto da superfície corporal?', ['1%', '5%', '9%', '0,1%'],
    'Útil quando as áreas queimadas são irregulares.', QUEIM),
  t.mc('tra-14', 3, 'Na fórmula de Parkland, como se divide o volume das primeiras 24 horas?', [
    'Metade nas primeiras 8 horas, contadas a partir da hora da queimadura',
    'Tudo na primeira hora',
    'Metade nas primeiras 24 horas e metade no dia seguinte',
    'Volume igual a cada 6 horas',
  ], 'A outra metade corre nas 16 horas seguintes. O ajuste final é guiado pela diurese.', QUEIM),
];

/* ---------------- Centro cirúrgico e CME ---------------- */

const RDC15 = 'ANVISA, RDC nº 15/2012 (processamento de produtos para saúde).';
const SOBECC = 'SOBECC, Diretrizes de práticas em enfermagem cirúrgica e processamento de produtos para a saúde.';
const CIR = 'ANVISA, Medidas de Prevenção de Infecção Relacionada à Assistência à Saúde (2017), infecção de sítio cirúrgico.';
const cc = criar('centro-cirurgico');

export const CENTRO_CIRURGICO: Questao[] = [
  cc.ord('cc-01', 2, 'Ordene as etapas do processamento de produtos na CME.', ['Limpeza', 'Inspeção e preparo', 'Esterilização', 'Armazenamento', 'Distribuição'],
    'Sem limpeza bem-feita, a esterilização não é garantida.', RDC15),
  cc.par('cc-02', 2, 'Associe a área da CME à atividade.', [
    ['Área suja (expurgo)', 'Recepção e limpeza dos materiais'],
    ['Área limpa', 'Inspeção, preparo e esterilização'],
    ['Área de guarda', 'Armazenamento e distribuição dos estéreis'],
  ], 'O fluxo é unidirecional: do sujo para o limpo, sem cruzamento.', RDC15),
  cc.mc('cc-03', 1, 'Qual o agente esterilizante da autoclave?', ['Vapor saturado sob pressão', 'Calor seco', 'Óxido de etileno', 'Radiação ultravioleta'],
    'É o método mais usado para materiais que resistem ao calor e à umidade.', SOBECC),
  cc.mc('cc-04', 2, 'Qual indicador comprova a morte dos microrganismos na esterilização a vapor?', ['Indicador biológico', 'Fita zebrada (indicador químico classe 1)', 'Etiqueta de validade', 'Termômetro da sala'],
    'O indicador biológico usa esporos de Geobacillus stearothermophilus.', SOBECC),
  cc.tf('cc-05', 2, 'A fita zebrada que muda de cor prova que o pacote está estéril.', false,
    'Ela só mostra que o pacote passou pelo processo. Não garante a esterilidade.', SOBECC),
  cc.mc('cc-06', 3, 'Para que serve o teste de Bowie-Dick?', ['Verificar a remoção do ar em autoclaves com pré-vácuo', 'Medir a umidade do pacote', 'Testar a validade do material', 'Avaliar a limpeza manual'],
    'É feito diariamente, na primeira carga, com a autoclave vazia.', SOBECC),
  cc.mc('cc-07', 2, 'Qual método é indicado para materiais termossensíveis?', ['Peróxido de hidrogênio (plasma) ou óxido de etileno', 'Autoclave a vapor', 'Estufa de calor seco', 'Fervura'],
    'São métodos de baixa temperatura.', SOBECC),
  cc.par('cc-08', 2, 'Associe a função da equipe cirúrgica.', [
    ['Circulante de sala', 'Não está paramentado e provê materiais à equipe'],
    ['Instrumentador', 'Paramentado, organiza e passa os instrumentais'],
    ['Enfermeiro do centro cirúrgico', 'Planeja, coordena e supervisiona a assistência'],
  ], 'O circulante também confere o checklist e registra os eventos da cirurgia.', SOBECC),
  cc.mc('cc-09', 2, 'Antissepsia cirúrgica das mãos com escovação, na primeira cirurgia do dia: quanto tempo dura?', ['De 3 a 5 minutos', '20 segundos', '10 minutos ou mais', '30 segundos'],
    'Nas cirurgias seguintes, de 2 a 3 minutos.', 'ANVISA, Segurança do paciente: higienização das mãos.'),
  cc.mc('cc-10', 2, 'Onde colocar a placa do bisturi elétrico?', [
    'Em área muscular e bem vascularizada, sem pelos, perto do campo cirúrgico',
    'Sobre proeminência óssea',
    'Sobre a prótese metálica do paciente',
    'Em área com cicatriz',
  ], 'Isso evita queimaduras no ponto de retorno da corrente.', SOBECC),
  cc.tf('cc-11', 2, 'A tricotomia, quando necessária, deve ser feita com tricotomizador elétrico, perto do horário da cirurgia.', true,
    'Lâminas causam microlesões que aumentam o risco de infecção do sítio cirúrgico.', CIR),
  cc.mc('cc-12', 2, 'Quando deve ser dada a antibioticoprofilaxia cirúrgica, na maioria dos casos?', ['Até 60 minutos antes da incisão', '24 horas antes', 'Logo após o fim da cirurgia', 'Só se aparecer febre'],
    'Assim o antibiótico está no tecido no momento da incisão.', CIR),
  cc.mc('cc-13', 2, 'Segundo a ASA, até quanto tempo antes da anestesia eletiva o adulto pode tomar líquidos claros (água, chá, suco sem polpa)?', ['2 horas', '8 horas', '12 horas', '30 minutos'],
    'Refeições leves: 6 horas; alimentos gordurosos: 8 horas. Siga o protocolo da instituição.', 'American Society of Anesthesiologists, Practice Guidelines for Preoperative Fasting (2017).'),
  cc.tf('cc-14', 1, 'Compressas, gazes e instrumentais são contados antes e ao final da cirurgia.', true,
    'A contagem evita esquecer material dentro do paciente.', 'OMS, Cirurgia Segura Salva Vidas.'),
  cc.mc('cc-15', 2, 'O que avalia o índice de Aldrete e Kroulik na sala de recuperação pós-anestésica?', [
    'Atividade, respiração, circulação, consciência e saturação',
    'Apenas a dor',
    'Risco de queda',
    'Risco de lesão por pressão',
  ], 'A pontuação ajuda a decidir a alta da recuperação pós-anestésica.', SOBECC),
];

/* ---------------- Saúde da mulher e obstetrícia ---------------- */

const PN = 'Ministério da Saúde, Caderno de Atenção Básica nº 32 (pré-natal de baixo risco).';
const AR = 'Ministério da Saúde, Manual de gestação de alto risco (2022).';
const HPP = 'OPAS, Recomendações assistenciais para prevenção, diagnóstico e tratamento da hemorragia obstétrica (2018).';
const m = criar('saude-mulher');

export const SAUDE_MULHER: Questao[] = [
  m.mc('mul-01', 1, 'Qual é um sinal de CERTEZA da gravidez?', ['Batimentos cardíacos fetais', 'Atraso menstrual', 'Náuseas', 'Aumento das mamas'],
    'Sinais de certeza: BCF, movimentos fetais percebidos pelo examinador e ultrassom. Atraso menstrual e náuseas são de presunção.', PN),
  m.mc('mul-02', 1, 'Qual a faixa normal dos batimentos cardíacos fetais?', ['110 a 160 bpm', '60 a 100 bpm', '160 a 200 bpm', '80 a 110 bpm'],
    'Fora dessa faixa, a gestante deve ser avaliada.', PN),
  m.mc('mul-03', 2, 'Por volta de quantas semanas o fundo uterino atinge a altura da cicatriz umbilical?', ['20 semanas', '12 semanas', '30 semanas', '36 semanas'],
    'Com 12 semanas, o útero começa a ser palpado logo acima da sínfise púbica.', PN),
  m.mc('mul-04', 2, 'A partir de quando o sonar Doppler costuma detectar os BCF?', ['Por volta de 12 semanas', 'Com 4 semanas', 'Só após 30 semanas', 'Com 6 semanas'],
    'O estetoscópio de Pinard só consegue a partir de cerca de 20 semanas.', PN),
  m.tf('mul-05', 2, 'Pré-eclâmpsia é hipertensão após 20 semanas de gestação, com proteinúria ou sinais de lesão de órgãos.', true,
    'Sinais de gravidade incluem cefaleia, alterações visuais e dor no epigástrio.', AR),
  m.mc('mul-06', 3, 'Qual o antídoto do sulfato de magnésio em caso de intoxicação?', ['Gluconato de cálcio', 'Naloxona', 'Flumazenil', 'Protamina'],
    'Sinais de intoxicação: perda do reflexo patelar, depressão respiratória e diurese baixa.', AR),
  m.tf('mul-07', 2, 'Durante o uso de sulfato de magnésio, a enfermagem monitora reflexo patelar, frequência respiratória e diurese.', true,
    'Reflexo ausente, respiração lenta ou pouca urina exigem avaliação imediata.', AR),
  m.mc('mul-08', 2, 'Qual a principal causa de hemorragia pós-parto?', ['Atonia uterina', 'Laceração de períneo', 'Restos placentários', 'Distúrbio de coagulação'],
    'Os "4 Ts": tônus (a mais comum), trauma, tecido e trombina.', HPP),
  m.mc('mul-09', 2, 'Para prevenir a hemorragia pós-parto, o que se recomenda logo após o nascimento?', ['Ocitocina 10 UI por via intramuscular', 'Ácido acetilsalicílico', 'Furosemida', 'Nada até a placenta sair'],
    'A ocitocina é o uterotônico de primeira escolha para todas as parturientes.', HPP),
  m.mc('mul-10', 3, 'Na gestação, qual glicemia de jejum já indica diabetes gestacional?', ['De 92 a 125 mg/dL', 'De 70 a 91 mg/dL', 'A partir de 126 mg/dL', 'A partir de 200 mg/dL'],
    'A partir de 126 mg/dL, considera-se diabetes diagnosticado na gestação (pré-existente).', 'OPAS, MS, FEBRASGO e SBD, Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil (2017).'),
  m.tf('mul-11', 2, 'No Brasil, mães que vivem com HIV são orientadas a não amamentar.', true,
    'O bebê recebe fórmula infantil, fornecida pelo SUS.', 'Ministério da Saúde, PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais.'),
  m.ord('mul-12', 2, 'Ordene os lóquios conforme aparecem após o parto.', ['Rubra (avermelhado)', 'Serosa (rosado a acastanhado)', 'Alba (esbranquiçado)'],
    'Lóquio com odor fétido ou febre sugere infecção puerperal.', PN),
  m.mc('mul-13', 2, 'Qual rede substituiu a Rede Cegonha em 2024?', ['Rede Alyne', 'Rede Bem Cuidar', 'Rede Mãe Brasileira', 'Rede Viva Mulher'],
    'A Rede Alyne amplia o cuidado materno-infantil com foco na redução da mortalidade materna.', 'Portarias GM/MS nº 5.349 e 5.350/2024.'),
];

/* ---------------- Imunização (mais) ---------------- */

const REDE = 'Ministério da Saúde, Manual de Rede de Frio do Programa Nacional de Imunizações (2017).';
const ESAVI = 'Ministério da Saúde e OPAS, vigilância de Eventos Supostamente Atribuíveis à Vacinação ou Imunização (ESAVI).';
const im = criar('imunizacao');

export const IMUNIZACAO_2: Questao[] = [
  im.mc('imu-06', 1, 'Em que faixa de temperatura as vacinas são conservadas na sala de vacinação?', ['+2 °C a +8 °C', '−20 °C a −10 °C', '+10 °C a +15 °C', '0 °C a +2 °C'],
    'O ideal é manter perto de +5 °C e registrar a temperatura no início e no fim do expediente.', REDE),
  im.tf('imu-07', 1, 'A maioria das vacinas pode ser congelada sem problema.', false,
    'O congelamento inativa muitas vacinas, especialmente as que têm adjuvante de alumínio.', REDE),
  im.mc('imu-08', 2, 'Qual vacina é contraindicada na gestação, por ser de vírus vivo atenuado?', ['Tríplice viral', 'dTpa', 'Influenza', 'Hepatite B'],
    'Varicela também. A febre amarela só é avaliada em situações especiais de risco.', 'Ministério da Saúde, Manual dos Centros de Referência para Imunobiológicos Especiais.'),
  im.lac('imu-09', 2, 'Hoje, o evento adverso pós-vacinação é chamado de ____.', ['ESAVI', 'EAPV', 'RAM', 'IRAS'],
    'ESAVI: Evento Supostamente Atribuível à Vacinação ou Imunização.', ESAVI),
  im.tf('imu-10', 1, 'A gestante deve receber a vacina Covid-19 em cada gestação.', true,
    'Faz parte do calendário da gestante.', 'Ministério da Saúde, Calendário Nacional de Vacinação da gestante (2026).'),
  im.mc('imu-11', 3, 'Duas vacinas injetáveis de vírus vivo não aplicadas no mesmo dia: qual o intervalo mínimo entre elas?', ['30 dias', '7 dias', '15 dias', 'Não há intervalo'],
    'Regra geral do PNI. Há exceções, como tríplice viral e febre amarela em menores de 2 anos, que não são aplicadas juntas.', 'Ministério da Saúde, Manual de Normas e Procedimentos para Vacinação (2014).'),
];
