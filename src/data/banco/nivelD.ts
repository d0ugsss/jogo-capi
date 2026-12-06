import type { Questao } from '../../types';
import { criar } from './criar';

/* ---------------- Hemoterapia ---------------- */

const HEMO = 'Ministério da Saúde, Guia para uso de hemocomponentes, 2ª ed. (2015).';
const PORT = 'Ministério da Saúde, Portaria de Consolidação nº 5/2017, Anexo IV (procedimentos hemoterápicos).';
const HEMOVIG = 'ANVISA, Marco conceitual e operacional de hemovigilância: guia para a hemovigilância no Brasil (2015).';
const h = criar('hemoterapia');

export const HEMOTERAPIA: Questao[] = [
  h.mc('hem-01', 1, 'Qual o tempo máximo de infusão de uma bolsa de concentrado de hemácias?', ['4 horas', '30 minutos', '8 horas', '12 horas'],
    'Acima de 4 horas aumenta o risco de contaminação bacteriana. Se não der tempo, a bolsa é descartada.', HEMO),
  h.tf('hem-02', 1, 'Nos primeiros 10 minutos da transfusão, o paciente deve ser acompanhado de perto, à beira do leito.', true,
    'É quando aparecem as reações mais graves, como a hemolítica aguda.', PORT),
  h.tf('hem-03', 1, 'Pode-se adicionar medicamento na bolsa de hemácias, desde que seja compatível.', false,
    'Nenhum medicamento entra na bolsa nem corre na mesma via do hemocomponente.', PORT),
  h.mc('hem-04', 2, 'Qual solução pode correr na mesma via do concentrado de hemácias?', ['Soro fisiológico 0,9%', 'Soro glicosado 5%', 'Ringer lactato', 'Água destilada'],
    'A glicose causa hemólise e agregação, e o cálcio do Ringer lactato pode formar coágulos no equipo.', HEMO),
  h.mc('hem-05', 2, 'Paciente do tipo O pode receber concentrado de hemácias de qual tipo?', ['Apenas O', 'A ou O', 'A, B, AB ou O', 'Apenas AB'],
    'O plasma do tipo O tem anti-A e anti-B. Por isso ele só recebe hemácias O, mas doa hemácias para todos.', HEMO),
  h.par('hem-06', 2, 'Associe o hemocomponente à forma de armazenamento.', [
    ['Concentrado de hemácias', 'Refrigerado, de 2 a 6 °C'],
    ['Concentrado de plaquetas', 'De 20 a 24 °C, sob agitação contínua'],
    ['Plasma fresco', 'Congelado até a hora do uso'],
  ], 'Plaquetas na geladeira perdem a função. Por isso ficam em temperatura ambiente controlada e em agitação.', HEMO),
  h.mc('hem-07', 2, 'Durante a transfusão, o paciente tem calafrios e temperatura de 38,4 °C (antes, 37 °C). Qual a primeira conduta?', [
    'Interromper a transfusão e manter o acesso com soro fisiológico 0,9%',
    'Diminuir o gotejamento e observar',
    'Dar antitérmico e continuar',
    'Trocar a bolsa por outra do mesmo tipo',
  ], 'Diante de qualquer suspeita de reação: parar, manter o acesso, conferir a identificação e avisar o médico e a agência transfusional.', HEMOVIG),
  h.tf('hem-08', 2, 'Na reação febril não hemolítica, a temperatura chega a 38 °C ou mais, com aumento de pelo menos 1 °C, durante ou até 4 horas após a transfusão.', true,
    'É a reação mais comum. No início não dá para diferenciá-la da hemolítica nem da contaminação bacteriana, por isso a transfusão é interrompida.', HEMOVIG),
  h.mc('hem-09', 3, 'Qual quadro, logo no início da transfusão, sugere reação hemolítica aguda por incompatibilidade ABO?', [
    'Febre, dor lombar, hipotensão e urina escura',
    'Urticária localizada, sem outros sintomas',
    'Prurido leve que melhora sozinho',
    'Tosse seca 3 dias depois',
  ], 'É a reação mais grave e quase sempre vem de erro de identificação. Pare na hora e acione a equipe.', HEMOVIG),
  h.tf('hem-10', 1, 'A causa mais comum de reação hemolítica aguda é erro de identificação do paciente, da amostra ou da bolsa.', true,
    'Por isso a conferência à beira do leito, com dois identificadores, comparando bolsa, prescrição e pulseira.', HEMOVIG),
  h.mc('hem-11', 3, 'Idosa cardiopata, na 2ª bolsa de hemácias, fica dispneica, hipertensa, com turgência jugular e estertores. Qual a hipótese?', [
    'Sobrecarga circulatória associada à transfusão (TACO)',
    'Reação alérgica leve',
    'Reação febril não hemolítica',
    'Hipotermia',
  ], 'Previna infundindo mais devagar em quem tem risco e avaliando com o médico diurético entre as bolsas.', HEMOVIG),
  h.mc('hem-12', 3, 'Desconforto respiratório agudo, hipoxemia e infiltrado pulmonar bilateral até 6 horas após a transfusão, sem sinais de sobrecarga. Qual a hipótese?', [
    'TRALI (lesão pulmonar aguda relacionada à transfusão)',
    'TACO (sobrecarga circulatória)',
    'Reação febril não hemolítica',
    'Reação hemolítica tardia',
  ], 'A TRALI é edema pulmonar não cardiogênico. Parar a transfusão e dar suporte respiratório.', HEMOVIG),
  h.tf('hem-13', 2, 'Hemocomponentes irradiados previnem a doença do enxerto contra o hospedeiro associada à transfusão.', true,
    'Indicados, por exemplo, em transplante de medula, alguns imunodeprimidos e transfusão intrauterina.', HEMO),
  h.mc('hem-14', 2, 'Para que serve o filtro do equipo de transfusão (170 a 260 micrômetros)?', ['Reter coágulos e agregados', 'Remover os leucócitos', 'Esterilizar o sangue', 'Aquecer o sangue'],
    'Todo hemocomponente passa por equipo com esse filtro. Remover leucócitos é outra coisa: a leucorredução, com filtro próprio.', HEMO),
  h.calc('hem-15', 2, 'Concentrado de hemácias de 300 mL prescrito para correr em 2 horas na bomba de infusão. Qual a vazão?', 150, 'mL/h',
    '300 mL ÷ 2 h = 150 mL/h. Lembre do limite de 4 horas por bolsa.', HEMO),
  h.tf('hem-16', 2, 'O plasma fresco congelado pode ser descongelado sobre a bancada, em temperatura ambiente.', false,
    'O descongelamento é feito a 37 °C, em equipamento próprio do serviço de hemoterapia.', HEMO),
  h.mc('hem-17', 1, 'O que conferir à beira do leito antes de instalar a bolsa?', [
    'Identificação do paciente com a bolsa e a prescrição, tipo, validade e aspecto',
    'Só o tipo sanguíneo escrito na bolsa',
    'Só o nome na prescrição',
    'Nada: a agência já conferiu',
  ], 'A última barreira contra o erro é a checagem à beira do leito.', PORT),
  h.tf('hem-18', 2, 'Temperatura, pulso e pressão arterial devem ser verificados e registrados antes do início e ao término da transfusão.', true,
    'Comparar com os valores de antes ajuda a reconhecer uma reação.', PORT),
  h.lac('hem-19', 2, 'O doador universal de concentrado de hemácias é o tipo ____.', ['O negativo', 'AB positivo', 'A negativo', 'B positivo'],
    'Hemácias O negativo não têm antígenos A, B nem RhD. São usadas na emergência, antes da tipagem.', HEMO),
  h.tf('hem-20', 3, 'No plasma, a lógica se inverte: o plasma AB pode ser dado a pacientes de qualquer tipo ABO.', true,
    'O plasma AB não tem anticorpos anti-A nem anti-B.', HEMO),
];

/* ---------------- AVC, IAM e emergências clínicas ---------------- */

const AVC = 'AHA/ASA, Diretriz para o manejo inicial do AVC isquêmico agudo (2019); Ministério da Saúde, Linha de cuidado do AVC no adulto.';
const SAMU = 'Rede Brasil AVC e Ministério da Saúde, campanha de reconhecimento do AVC.';
const SCA = 'ACC/AHA 2025, Diretriz de síndromes coronarianas agudas; SBC, Diretrizes de infarto agudo do miocárdio.';
const SBD = 'Sociedade Brasileira de Diabetes, Diretriz 2024.';
const WAO = 'World Allergy Organization, Anaphylaxis Guidance (2020).';
const EPI = 'American Epilepsy Society, Diretriz de tratamento do estado de mal epiléptico convulsivo (2016).';
const HAS = 'Diretriz Brasileira de Hipertensão Arterial 2025.';
const a = criar('avc-iam');

export const AVC_IAM: Questao[] = [
  a.mc('avc-01', 1, 'Que sigla o Brasil usa para reconhecer o AVC rapidamente?', ['SAMU: Sorriso, Abraço, Música, Urgente', 'ABCDE', 'SAMPLA', 'PQRST'],
    'Peça para sorrir, levantar os braços (abraço) e falar uma frase (música). Se algo falhar, é urgente: ligue 192.', SAMU),
  a.mc('avc-02', 2, 'Na regra geral, até quantas horas do início dos sintomas pode ser feito o trombolítico endovenoso (alteplase) no AVC isquêmico?', ['4,5 horas', '1 hora', '12 horas', '24 horas'],
    'O tempo conta a partir da última vez em que o paciente foi visto bem. Quanto antes, melhor: tempo é cérebro.', AVC),
  a.mc('avc-03', 2, 'Antes do trombolítico no AVC, a pressão arterial precisa estar abaixo de:', ['185/110 mmHg', '140/90 mmHg', '220/120 mmHg', '120/80 mmHg'],
    'Pressão acima disso aumenta o risco de sangramento cerebral.', AVC),
  a.tf('avc-04', 2, 'Depois da trombólise no AVC, a PA deve ser mantida abaixo de 180/105 mmHg nas primeiras 24 horas.', true,
    'Afira a PA com frequência, conforme o protocolo da instituição, e comunique valores acima da meta.', AVC),
  a.mc('avc-05', 1, 'Qual exame urgente diferencia AVC isquêmico de hemorrágico?', ['Tomografia de crânio sem contraste', 'Eletroencefalograma', 'Raio X de crânio', 'Punção lombar'],
    'O trombolítico só é considerado depois de excluída a hemorragia.', AVC),
  a.tf('avc-06', 1, 'A glicemia capilar deve ser medida logo na chegada de todo paciente com suspeita de AVC.', true,
    'Hipoglicemia pode imitar um AVC, e glicemia muito alta ou baixa muda a conduta.', AVC),
  a.calc('avc-07', 3, 'Alteplase no AVC: 0,9 mg/kg, no máximo 90 mg. Paciente de 80 kg. Qual a dose total?', 72, 'mg',
    '0,9 × 80 = 72 mg: 10% (7,2 mg) em bolus em 1 minuto e o restante em 60 minutos.', AVC),
  a.tf('avc-08', 3, 'No AVC, um paciente de 110 kg recebe 99 mg de alteplase (0,9 mg/kg).', false,
    'A dose é 0,9 mg/kg, com teto de 90 mg.', AVC),
  a.tf('avc-09', 2, 'O paciente com AVC deve ficar em jejum, inclusive de comprimidos, até passar pela triagem de deglutição.', true,
    'A disfagia é comum após o AVC e causa broncoaspiração e pneumonia.', AVC),
  a.mc('avc-10', 2, 'Qual escala quantifica o déficit neurológico no AVC?', ['NIHSS', 'Braden', 'Morse', 'Apgar'],
    'A NIHSS vai de 0 a 42 e ajuda a decidir o tratamento e acompanhar a evolução.', AVC),
  a.mc('avc-11', 1, 'Paciente com dor torácica chega ao pronto-socorro. Em quanto tempo o ECG deve ser feito e interpretado?', ['Até 10 minutos', 'Até 1 hora', 'Até 30 minutos', 'Até 6 horas'],
    'O ECG precoce identifica o infarto com supra de ST, que precisa de reperfusão imediata.', SCA),
  a.mc('avc-12', 2, 'No infarto com supra de ST, qual a meta de tempo porta-balão para a angioplastia primária?', ['Até 90 minutos', 'Até 6 horas', 'Até 24 horas', 'Até 3 horas'],
    'Quanto mais rápido o vaso é aberto, mais músculo cardíaco é salvo.', SCA),
  a.mc('avc-13', 2, 'Se a opção for o trombolítico no infarto com supra de ST, qual a meta de tempo porta-agulha?', ['Até 30 minutos', 'Até 90 minutos', 'Até 2 horas', 'Até 10 minutos'],
    'Usado quando a angioplastia não está disponível a tempo.', SCA),
  a.tf('avc-14', 2, 'No infarto, oxigênio é indicado para todos os pacientes, mesmo com saturação de 97%.', false,
    'Oxigênio só com SpO2 abaixo de 90% ou desconforto respiratório. Em quem satura bem, não traz benefício.', SCA),
  a.mc('avc-15', 3, 'Paciente com dor torácica tomou sildenafila ontem à noite. O que está contraindicado?', ['Nitrato', 'AAS mastigado', 'ECG', 'Acesso venoso'],
    'Nitrato com inibidor da fosfodiesterase-5 pode causar hipotensão grave: 24 h após sildenafila e 48 h após tadalafila.', SCA),
  a.tf('avc-16', 3, 'No infarto de ventrículo direito, nitratos e diuréticos devem ser evitados, porque o débito depende da pré-carga.', true,
    'Esses pacientes podem ter hipotensão grave com nitrato. Suspeite quando o infarto é inferior.', SCA),
  a.mc('avc-17', 1, 'Qual exame laboratorial é o preferido para diagnosticar infarto?', ['Troponina', 'CK total', 'TGO', 'Amilase'],
    'A troponina é o marcador mais sensível e específico de lesão do músculo cardíaco.', SCA),
  a.mc('avc-18', 2, 'Hipoglicemia (58 mg/dL) em paciente consciente, que consegue engolir. Qual a conduta?', [
    '15 g de carboidrato de absorção rápida e nova glicemia em 15 minutos',
    'Insulina regular',
    'Esperar a próxima refeição',
    'Glicose 50% intramuscular',
  ], 'É a "regra dos 15": repita se continuar abaixo de 70 mg/dL. Inconsciente, a via é venosa.', SBD),
  a.tf('avc-19', 2, 'Na cetoacidose diabética, o potássio deve estar acima de 3,3 mEq/L antes de iniciar a insulina.', true,
    'A insulina leva o potássio para dentro das células. Começar com potássio baixo pode causar arritmia grave.', SBD),
  a.mc('avc-20', 3, 'Anafilaxia em adulto: qual o medicamento e a via de primeira escolha?', [
    'Adrenalina intramuscular na face lateral da coxa',
    'Anti-histamínico oral',
    'Corticoide endovenoso',
    'Adrenalina subcutânea no braço',
  ], '0,01 mg/kg da adrenalina 1 mg/mL, até 0,5 mg no adulto, repetindo em 5 a 15 minutos se preciso. Corticoide e anti-histamínico são complementares.', WAO),
  a.mc('avc-21', 2, 'Crise convulsiva que dura mais de 5 minutos. Como se chama e qual o primeiro grupo de medicamentos?', [
    'Estado de mal epiléptico; benzodiazepínico',
    'Crise de ausência; antibiótico',
    'Síncope; adrenalina',
    'Crise febril; dipirona',
  ], 'Depois dos 5 minutos a crise tende a não parar sozinha. Proteja, ofereça oxigênio e cheque a glicemia.', EPI),
  a.tf('avc-22', 1, 'Durante a convulsão, deve-se colocar um objeto entre os dentes para proteger a língua.', false,
    'Nada na boca. Proteja a cabeça, afaste objetos, marque o tempo e lateralize depois da crise.', EPI),
  a.mc('avc-23', 3, 'O que diferencia a emergência da urgência hipertensiva?', [
    'Na emergência há lesão aguda de órgão-alvo',
    'Na urgência a PA é sempre mais alta',
    'Na emergência basta PA acima de 140/90 mmHg',
    'Não há diferença',
  ], 'Exemplos de emergência: AVC, edema agudo de pulmão, dissecção de aorta. Exigem redução controlada com medicação endovenosa.', HAS),
];

/* ---------------- Neonatologia e pediatria ---------------- */

const SBP_REAN = 'Sociedade Brasileira de Pediatria, Reanimação do recém-nascido ≥ 34 semanas em sala de parto (2022).';
const RN = 'Ministério da Saúde, Atenção à saúde do recém-nascido: guia para os profissionais de saúde (2014).';
const PEZINHO = 'Ministério da Saúde, Triagem neonatal biológica: manual técnico (2016).';
const CORACAO = 'Ministério da Saúde, Portaria SCTIE nº 20/2014 (oximetria de pulso, teste do coraçãozinho).';
const DIARREIA = 'Ministério da Saúde, Manejo do paciente com diarreia (Planos A, B e C).';
const ALEIT = 'Ministério da Saúde, Guia alimentar para crianças brasileiras menores de 2 anos (2019).';
const CANGURU = 'Ministério da Saúde, Atenção humanizada ao recém-nascido: Método Canguru, 3ª ed. (2017).';
const VSR = 'Sociedade Brasileira de Pediatria, Diretrizes para o manejo da infecção pelo vírus sincicial respiratório (2017).';
const VAC = 'Ministério da Saúde, Manual de normas e procedimentos para vacinação (2014).';
const n = criar('neo-pediatria');

export const NEO_PEDIATRIA: Questao[] = [
  n.mc('neo-01', 2, 'RN a termo nasce sem respirar e hipotônico. Após os passos iniciais, quando deve começar a ventilação com pressão positiva?', [
    'Dentro do primeiro minuto de vida (minuto de ouro)',
    'Depois do Apgar de 5 minutos',
    'Após 10 minutos de observação',
    'Só se a FC ficar abaixo de 60 bpm',
  ], 'Apneia, respiração irregular ou FC abaixo de 100 bpm indicam ventilar ainda no primeiro minuto.', SBP_REAN),
  n.mc('neo-02', 2, 'Com que frequência se ventila o recém-nascido na reanimação?', ['40 a 60 por minuto', '10 a 12 por minuto', '100 a 120 por minuto', '20 por minuto'],
    'Ritmo de "aperta, solta, solta".', SBP_REAN),
  n.mc('neo-03', 3, 'Na reanimação neonatal, quando se iniciam as compressões torácicas?', [
    'FC abaixo de 60 bpm apesar de ventilação adequada',
    'FC abaixo de 100 bpm',
    'Logo ao nascer, se não chorar',
    'Apgar menor que 7 no 1º minuto',
  ], 'A causa da bradicardia no RN quase sempre é respiratória. Primeiro garanta a ventilação efetiva.', SBP_REAN),
  n.lac('neo-04', 3, 'Na reanimação neonatal, a relação entre compressões e ventilações é de ____.', ['3:1', '30:2', '15:2', '5:1'],
    'São 90 compressões e 30 ventilações por minuto.', SBP_REAN),
  n.mc('neo-05', 1, 'Qual dose de vitamina K se aplica no RN a termo logo após o nascimento?', ['1 mg intramuscular', '10 mg endovenosa', '0,1 mg oral', 'Não se aplica'],
    'Previne a doença hemorrágica do recém-nascido.', RN),
  n.mc('neo-06', 1, 'Quando deve ser coletado o teste do pezinho?', ['Entre o 3º e o 5º dia de vida', 'Nas primeiras 6 horas', 'Com 1 mês', 'Com 6 meses'],
    'Antes de 48 horas de amamentação alguns resultados ficam pouco confiáveis; depois do 5º dia, o diagnóstico atrasa.', PEZINHO),
  n.tf('neo-07', 2, 'O teste do coraçãozinho é feito entre 24 e 48 horas de vida, medindo a saturação no membro superior direito e em um membro inferior.', true,
    'Altera com saturação abaixo de 95% ou diferença de 3% ou mais entre os locais: repete em 1 hora e, se persistir, ecocardiograma.', CORACAO),
  n.tf('neo-08', 2, 'Icterícia que aparece nas primeiras 24 horas de vida é considerada fisiológica.', false,
    'Icterícia nas primeiras 24 horas é patológica até prova em contrário, como na doença hemolítica. Avise a equipe.', RN),
  n.mc('neo-09', 1, 'Até que idade o aleitamento materno deve ser exclusivo?', ['6 meses', '4 meses', '1 ano', '2 anos'],
    'Depois, continua junto com a alimentação complementar até 2 anos ou mais.', ALEIT),
  n.par('neo-10', 2, 'Associe o plano de hidratação ao quadro da criança com diarreia.', [
    ['Plano A', 'Sem desidratação: tratamento em casa'],
    ['Plano B', 'Com desidratação: soro oral na unidade de saúde'],
    ['Plano C', 'Desidratação grave: hidratação venosa'],
  ], 'A classificação usa estado geral, olhos, sede e sinal da prega.', DIARREIA),
  n.calc('neo-11', 2, 'Plano B: 50 a 100 mL/kg de soro oral em 4 a 6 horas. Para uma criança de 12 kg, qual o volume MÍNIMO?', 600, 'mL',
    '50 mL × 12 kg = 600 mL (o máximo seria 1.200 mL).', DIARREIA),
  n.mc('neo-12', 2, 'Qual destes é sinal de desidratação na criança?', ['Olhos fundos e sinal da prega que desaparece lentamente', 'Lágrimas presentes', 'Criança alerta e sem sede', 'Fontanela abaulada'],
    'Na desidratação a fontanela fica deprimida, e a criança fica irritada e com sede.', DIARREIA),
  n.mc('neo-13', 2, 'Qual a frequência cardíaca esperada de um recém-nascido em repouso?', ['120 a 160 bpm', '60 a 80 bpm', '80 a 100 bpm', '180 a 220 bpm'],
    'A frequência respiratória esperada é de 40 a 60 irpm.', RN),
  n.tf('neo-14', 1, 'O Método Canguru favorece o vínculo, o aleitamento e o controle da temperatura do RN de baixo peso.', true,
    'O contato pele a pele também reduz o estresse e o tempo de internação.', CANGURU),
  n.mc('neo-15', 3, 'Lactente com bronquiolite viral. Qual o principal cuidado de enfermagem?', [
    'Desobstruir as narinas com soro e monitorar esforço respiratório e saturação',
    'Broncodilatador de rotina em todos',
    'Antibiótico precoce',
    'Corticoide para todos',
  ], 'O tratamento é de suporte: hidratação, oxigênio se preciso e vias aéreas pérvias.', VSR),
  n.tf('neo-16', 2, 'Na convulsão febril simples, a criança tem entre 6 meses e 5 anos, a crise é generalizada e dura menos de 15 minutos.', true,
    'Também não se repete em 24 horas. Oriente a família a manter a calma e proteger a criança.', 'American Academy of Pediatrics, Diretriz de crise febril simples (2011).'),
  n.mc('neo-17', 2, 'Qual o local preferido para injeção intramuscular em crianças menores de 2 anos?', ['Vasto lateral da coxa', 'Dorsoglúteo', 'Deltoide', 'Abdome'],
    'O vasto lateral é o músculo mais desenvolvido nessa idade e fica longe de nervos e vasos importantes.', VAC),
  n.calc('neo-18', 2, 'Dipirona 10 mg/kg para criança de 15 kg. A dipirona gotas tem 500 mg/mL, e 1 mL = 20 gotas. Quantas gotas?', 6, 'gotas',
    '10 × 15 = 150 mg. Cada gota tem 25 mg (500 ÷ 20). 150 ÷ 25 = 6 gotas.', 'Cálculo de medicação: 1 mL = 20 gotas.'),
];

/* ---------------- Saúde do idoso ---------------- */

const ESTATUTO = 'Estatuto da Pessoa Idosa, Lei nº 10.741/2003, com alterações (Leis nº 13.466/2017 e nº 14.423/2022).';
const CAB19 = 'Ministério da Saúde, Caderno de Atenção Básica nº 19: Envelhecimento e saúde da pessoa idosa (2006).';
const BEERS = 'American Geriatrics Society, Critérios de Beers (2023).';
const DELIRIUM = 'Inouye SK et al., Confusion Assessment Method (CAM); Hospital Elder Life Program.';
const IVCF = 'Moraes EN et al., Índice de Vulnerabilidade Clínico-Funcional-20 (IVCF-20), UFMG (2016).';
const id = criar('saude-idoso');

export const SAUDE_IDOSO: Questao[] = [
  id.mc('ido-01', 1, 'Pelo Estatuto da Pessoa Idosa, a partir de que idade a pessoa é considerada idosa?', ['60 anos', '65 anos', '70 anos', '55 anos'],
    'Vale para todos os direitos do Estatuto.', ESTATUTO),
  id.tf('ido-02', 1, 'A pessoa idosa internada tem direito a acompanhante em tempo integral.', true,
    'A instituição deve dar condições. Se não for possível, o profissional justifica por escrito.', ESTATUTO),
  id.tf('ido-03', 2, 'Entre as pessoas idosas, as com mais de 80 anos têm prioridade especial sobre as demais.', true,
    'A prioridade especial foi incluída no Estatuto em 2017.', ESTATUTO),
  id.mc('ido-04', 2, 'O que caracteriza o delirium?', [
    'Início agudo, curso flutuante e desatenção',
    'Piora lenta da memória ao longo de anos',
    'Humor triste persistente por semanas',
    'Esquecimento leve próprio da idade',
  ], 'O delirium é uma emergência: tem causa (infecção, dor, medicamentos, retenção urinária) que precisa ser procurada.', DELIRIUM),
  id.tf('ido-05', 3, 'O delirium hipoativo (paciente quieto e sonolento) é o tipo menos reconhecido pela equipe.', true,
    'Como não incomoda, passa despercebido. Avalie a atenção de todo idoso que "ficou paradinho".', DELIRIUM),
  id.mc('ido-06', 2, 'Qual instrumento a enfermagem pode usar para rastrear delirium à beira do leito?', ['CAM (Confusion Assessment Method)', 'Escala de Braden', 'Escala de Apgar', 'Escala de Morse'],
    'O CAM avalia início agudo e flutuação, desatenção, pensamento desorganizado e nível de consciência.', DELIRIUM),
  id.mc('ido-07', 2, 'Qual destas medidas ajuda a prevenir delirium no idoso internado?', [
    'Orientação no tempo, óculos e aparelho auditivo, sono preservado e mobilização precoce',
    'Contenção mecânica preventiva à noite',
    'Luz acesa a noite toda',
    'Sedativo de rotina para dormir',
  ], 'As medidas não farmacológicas são a base da prevenção.', DELIRIUM),
  id.mc('ido-08', 3, 'Segundo os Critérios de Beers, qual destes medicamentos deve ser evitado em idosos?', ['Prometazina', 'Paracetamol', 'Loratadina', 'Omeprazol por 7 dias'],
    'Anti-histamínicos de primeira geração têm efeito anticolinérgico: confusão, retenção urinária, constipação e quedas.', BEERS),
  id.tf('ido-09', 2, 'Benzodiazepínicos aumentam o risco de quedas, fraturas e delirium em idosos.', true,
    'Por isso estão entre os medicamentos a evitar nessa faixa etária.', BEERS),
  id.lac('ido-10', 2, 'Polifarmácia costuma ser definida como o uso regular de ____ ou mais medicamentos.', ['5', '2', '10', '15'],
    'Quanto mais medicamentos, maior o risco de interações e efeitos adversos.', CAB19),
  id.par('ido-11', 2, 'Associe a escala ao que ela avalia.', [
    ['Katz', 'Atividades básicas de vida diária'],
    ['Lawton', 'Atividades instrumentais de vida diária'],
    ['Morse', 'Risco de queda'],
    ['Braden', 'Risco de lesão por pressão'],
  ], 'Atividades básicas: banho, vestir, ir ao banheiro. Instrumentais: compras, dinheiro, remédios, telefone.', CAB19),
  id.mc('ido-12', 3, 'No IVCF-20, instrumento criado em Minas Gerais, a partir de quantos pontos o idoso tem alta vulnerabilidade clínico-funcional?', ['15 pontos', '3 pontos', '7 pontos', '30 pontos'],
    'De 0 a 6: baixa vulnerabilidade; de 7 a 14: moderada; 15 ou mais: alta.', IVCF),
  id.tf('ido-13', 2, 'A violência contra a pessoa idosa, suspeita ou confirmada, é de notificação compulsória.', true,
    'Notifica-se a vigilância e comunica-se a autoridade competente, como o Conselho do Idoso ou o Ministério Público.', ESTATUTO),
  id.mc('ido-14', 2, 'Idoso fica tonto ao levantar. PA deitado 130/80 mmHg; em pé, após 3 minutos, 105/70 mmHg. O que isso indica?', ['Hipotensão ortostática', 'PA normal para a idade', 'Crise hipertensiva', 'Choque séptico'],
    'Queda de 20 mmHg ou mais na sistólica (ou 10 na diastólica) ao ficar de pé. Oriente levantar em etapas.', CAB19),
  id.mc('ido-15', 2, 'Qual a principal medida para prevenir lesão por fricção (skin tear) no idoso?', [
    'Hidratar a pele e mobilizar com cuidado, sem arrastar',
    'Usar esparadrapo comum direto na pele',
    'Banho quente e demorado',
    'Massagear as áreas avermelhadas',
  ], 'Prefira coberturas e fixações de silicone, que saem sem arrancar a pele.', 'International Skin Tear Advisory Panel (ISTAP), Recomendações sobre lesões por fricção (2018).'),
  id.tf('ido-16', 1, 'Perda de memória que atrapalha as atividades do dia a dia faz parte do envelhecimento normal.', false,
    'Esquecimentos leves podem acontecer, mas prejuízo funcional sugere demência e precisa de avaliação.', CAB19),
];
