import type { Questao } from '../../types';
import { criar } from './criar';

const SSC = 'Surviving Sepsis Campaign, diretrizes internacionais 2026 (Critical Care Medicine).';
const ILAS = 'Instituto Latino-Americano de Sepse (ILAS), protocolo gerenciado de sepse.';
const SEP3 = 'Singer et al., Sepsis-3, JAMA 2016.';
const s = criar('sepse-choque');

export const SEPSE: Questao[] = [
  s.mc('sep-01', 1, 'Pelo consenso Sepsis-3, o que é sepse?', [
    'Disfunção orgânica ameaçadora à vida, causada por resposta desregulada à infecção',
    'Qualquer infecção com febre',
    'Infecção no sangue confirmada por hemocultura',
    'Febre acima de 39 °C por mais de 3 dias',
  ], 'Sepse não exige hemocultura positiva: é infecção com disfunção de órgão.', SEP3),
  s.par('sep-02', 2, 'Critérios do qSOFA: associe ao ponto de corte.', [
    ['Frequência respiratória', '22 irpm ou mais'],
    ['Pressão sistólica', '100 mmHg ou menos'],
    ['Estado mental', 'Alteração do nível de consciência'],
  ], 'Cada critério vale 1 ponto. Mesmo assim, o qSOFA não deve ser usado sozinho para triagem.', SEP3),
  s.tf('sep-03', 2, 'O qSOFA deve ser usado sozinho como ferramenta de triagem de sepse.', false,
    'As diretrizes recomendam não usar o qSOFA isolado; prefira NEWS, NEWS2, MEWS ou SIRS. Sozinho, ele deixa passar muitos casos.', SSC),
  s.mc('sep-04', 2, 'Na sepse provável ou no choque séptico, em quanto tempo o antibiótico deve ser iniciado?', ['Imediatamente, de preferência em até 1 hora', 'Em até 6 horas', 'Após o resultado da hemocultura', 'Em até 24 horas'],
    'Cada hora de atraso aumenta a mortalidade no choque séptico.', SSC),
  s.tf('sep-05', 1, 'As hemoculturas devem ser coletadas antes do antibiótico, desde que isso não atrase o início dele.', true,
    'Antibiótico antes da coleta reduz a chance de identificar o germe.', ILAS),
  s.mc('sep-06', 2, 'Na hipoperfusão induzida pela sepse, quanto cristaloide se sugere nas primeiras 3 horas?', ['Pelo menos 30 mL/kg', '10 mL/kg', '5 mL/kg', '100 mL/kg'],
    'Ex.: paciente de 70 kg recebe pelo menos 2.100 mL, com reavaliação frequente da resposta.', SSC),
  s.mc('sep-07', 1, 'Qual a meta inicial de pressão arterial média (PAM) no choque séptico com vasopressor?', ['65 mmHg', '45 mmHg', '90 mmHg', '110 mmHg'],
    'PAM de 65 mmHg é a meta inicial recomendada.', SSC),
  s.mc('sep-08', 2, 'Qual o vasopressor de primeira escolha no choque séptico?', ['Norepinefrina', 'Dopamina', 'Adrenalina', 'Dobutamina'],
    'A vasopressina e a adrenalina entram como associação, se necessário.', SSC),
  s.tf('sep-09', 3, 'A norepinefrina pode ser iniciada em acesso periférico, sem esperar o acesso central.', true,
    'A diretriz sugere iniciar pelo periférico em vez de atrasar o vasopressor, com vigilância rigorosa do local.', SSC),
  s.mc('sep-10', 3, 'Na possível sepse SEM choque, qual a conduta sugerida para o antibiótico?', [
    'Avaliação rápida e, se a suspeita persistir, antibiótico em até 3 horas',
    'Iniciar só após o resultado da cultura',
    'Não usar antibiótico',
    'Iniciar em até 12 horas',
  ], 'Na sepse provável ou no choque, é imediato (até 1 h).', SSC),
  s.lac('sep-11', 2, 'Lactato acima de ____ mmol/L indica hipoperfusão e entra na definição de choque séptico.', ['2', '0,5', '10', '20'],
    'Choque séptico: vasopressor para PAM ≥ 65 mmHg e lactato > 2 mmol/L apesar de volume adequado.', SEP3),
];

const AHA = 'American Heart Association, Diretrizes de RCP e ACE 2025.';
const p = criar('pcr-rcp');

export const PCR: Questao[] = [
  p.mc('pcr-01', 2, 'Adulto engasgado, consciente, não consegue tossir nem falar. O que fazer, pelas diretrizes de 2025?', [
    'Alternar 5 golpes nas costas e 5 compressões abdominais',
    'Só compressões abdominais, sem parar',
    'Dar água para ajudar a descer',
    'Fazer varredura com o dedo na boca',
  ], 'Desde 2025, a AHA recomenda ciclos de 5 golpes nas costas seguidos de 5 compressões abdominais até desobstruir ou a vítima ficar inconsciente.', AHA),
  p.mc('pcr-02', 2, 'Bebê (menor de 1 ano) engasgado, sem conseguir chorar nem tossir. O que fazer?', [
    '5 golpes nas costas e 5 compressões torácicas, repetindo',
    '5 compressões abdominais',
    'Virar de cabeça para baixo e sacudir',
    'Varredura às cegas com o dedo',
  ], 'Em bebês não se fazem compressões abdominais: há risco de lesão no fígado e em outros órgãos.', AHA),
  p.tf('pcr-03', 1, 'Compressões abdominais são indicadas para bebês menores de 1 ano engasgados.', false,
    'Em bebês, usam-se golpes nas costas e compressões torácicas.', AHA),
  p.tf('pcr-04', 1, 'Se a vítima engasgada ficar inconsciente, deve-se chamar ajuda e iniciar a RCP.', true,
    'Ao abrir a via aérea para ventilar, olhe a boca e retire o objeto só se ele estiver visível.', AHA),
  p.tf('pcr-05', 1, 'Na obstrução de via aérea, deve-se fazer a varredura às cegas com o dedo na boca.', false,
    'A varredura às cegas pode empurrar o objeto mais para dentro. Retire apenas o que estiver visível.', AHA),
  p.tf('pcr-06', 2, 'As diretrizes de 2025 da AHA passaram a usar uma cadeia de sobrevivência única, para PCR dentro e fora do hospital.', true,
    'Antes havia duas cadeias, uma intra-hospitalar e outra extra-hospitalar.', AHA),
  p.mc('pcr-07', 3, 'No recém-nascido que não precisa de reanimação, por quanto tempo, no mínimo, se recomenda adiar o clampeamento do cordão?', ['Pelo menos 60 segundos', '5 segundos', '10 minutos', 'Não se adia o clampeamento'],
    'Vale para recém-nascidos a termo e prematuros que não precisam de reanimação.', AHA),
  p.ord('pcr-08', 1, 'Adulto caído na rua. Ordene as primeiras ações.', [
    'Verificar se o local é seguro',
    'Checar se responde e se respira normalmente',
    'Chamar o SAMU 192 e pedir um DEA',
    'Iniciar compressões torácicas',
  ], 'Segurança primeiro. Sem resposta e sem respiração normal: acione ajuda e comece as compressões.', AHA),
  p.tf('pcr-09', 1, 'O DEA (desfibrilador externo automático) deve ser usado assim que estiver disponível.', true,
    'A desfibrilação precoce aumenta muito a sobrevivência na fibrilação ventricular.', AHA),
  p.tf('pcr-10', 2, 'Respiração agônica (gasping) deve ser tratada como ausência de respiração normal.', true,
    'Gasping não é respiração eficaz: é sinal de PCR. Inicie a RCP.', AHA),
];
