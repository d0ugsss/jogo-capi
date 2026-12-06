import type { Questao } from '../../types';
import { criar } from './criar';

const FARMA = 'Brunton et al., Goodman & Gilman: As Bases Farmacológicas da Terapêutica.';
const BULA = 'ANVISA, bulário eletrônico (bula para o profissional).';
const f = criar('farmacologia');

export const FARMACOLOGIA: Questao[] = [
  f.par('far-01', 2, 'Associe a intoxicação ao antídoto.', [
    ['Heparina', 'Protamina'],
    ['Opioides', 'Naloxona'],
    ['Benzodiazepínicos', 'Flumazenil'],
    ['Paracetamol', 'N-acetilcisteína'],
    ['Varfarina', 'Vitamina K'],
  ], 'Antídotos são cobrados com frequência em provas e salvam vidas no plantão.', FARMA),
  f.mc('far-02', 2, 'A furosemida é um diurético de alça. Qual alteração laboratorial é mais esperada?', ['Hipocalemia (potássio baixo)', 'Hipercalemia (potássio alto)', 'Hiperglicemia grave', 'Hipercalcemia'],
    'A furosemida elimina potássio. Observe fraqueza, cãibras e arritmias.', FARMA),
  f.mc('far-03', 2, 'A espironolactona pode causar qual alteração?', ['Hipercalemia (potássio alto)', 'Hipocalemia (potássio baixo)', 'Hipoglicemia', 'Hiponatremia grave sempre'],
    'Ela é poupadora de potássio: cuidado ao associar com IECA ou suplemento de potássio.', FARMA),
  f.mc('far-04', 2, 'Antes de administrar digoxina, o que a enfermagem verifica?', ['Pulso apical por 1 minuto completo', 'Temperatura axilar', 'Glicemia capilar', 'Saturação de oxigênio'],
    'Em adultos, FC abaixo de 60 bpm é motivo para suspender e comunicar antes de dar a dose.', FARMA),
  f.mc('far-05', 2, 'Qual destes é sinal de intoxicação digitálica?', ['Náuseas, vômitos e visão amarelada', 'Tosse seca', 'Hipertensão grave', 'Aumento do apetite'],
    'Também podem surgir arritmias e bradicardia. A hipocalemia aumenta o risco.', FARMA),
  f.mc('far-06', 2, 'Qual exame guia o ajuste da dose da varfarina?', ['TAP com INR', 'TTPa', 'Hemograma', 'Glicemia'],
    'O INR guia a varfarina. O TTPa é usado para a heparina não fracionada em infusão contínua.', FARMA),
  f.mc('far-07', 1, 'Qual o efeito adverso mais comum dos inibidores da ECA, como o captopril?', ['Tosse seca', 'Diarreia sanguinolenta', 'Queda de cabelo', 'Ganho de peso rápido'],
    'Se a tosse incomodar muito, o médico pode trocar por outra classe (BRA, como losartana).', FARMA),
  f.mc('far-08', 1, 'Qual insulina pode ser administrada por via endovenosa?', ['Regular', 'NPH', 'Glargina', 'Degludeca'],
    'A regular é solução transparente. NPH é suspensão e nunca vai na veia.', 'Sociedade Brasileira de Diabetes, Diretriz.'),
  f.mc('far-09', 2, 'Qual o efeito adverso mais grave dos opioides, como a morfina?', ['Depressão respiratória', 'Diarreia', 'Hipertensão', 'Insônia'],
    'Monitore frequência respiratória e sedação. A constipação é o efeito mais comum.', FARMA),
  f.tf('far-10', 1, 'Anti-inflamatórios não esteroides (AINEs) podem causar lesão gástrica e piorar a função dos rins.', true,
    'Cuidado em idosos, renais crônicos e quem tem histórico de úlcera.', FARMA),
  f.tf('far-11', 2, 'O corticoide usado por tempo prolongado não deve ser suspenso de forma abrupta.', true,
    'A suspensão brusca pode causar insuficiência adrenal. A retirada é gradual.', FARMA),
  f.mc('far-12', 3, 'Para evitar a "síndrome do homem vermelho", como deve ser infundida a vancomicina?', ['Lentamente, em pelo menos 60 minutos', 'Em bolus rápido', 'Por via intramuscular', 'Sem diluir'],
    'A infusão rápida libera histamina e causa vermelhidão no rosto e no tronco.', BULA),
  f.mc('far-13', 3, 'Quais os efeitos tóxicos clássicos dos aminoglicosídeos (gentamicina, amicacina)?', ['Nefrotoxicidade e ototoxicidade', 'Hepatite e icterícia', 'Hipertensão e taquicardia', 'Hiperglicemia e ganho de peso'],
    'Monitore função renal, diurese e queixas de zumbido ou perda auditiva.', FARMA),
  f.tf('far-14', 1, 'O sulfato ferroso pode deixar as fezes escurecidas, o que é esperado.', true,
    'Oriente o paciente para não se assustar. Ele é melhor absorvido longe das refeições.', BULA),
  f.mc('far-15', 2, 'Na anafilaxia, qual a via de escolha para a primeira dose de adrenalina?', ['Intramuscular, na face anterolateral da coxa', 'Subcutânea no braço', 'Endovenosa em bolus sem diluir', 'Inalatória'],
    'A IM no vasto lateral é rápida e segura. A EV fica para situações específicas, com monitorização.', 'Organização Mundial de Alergia (WAO), diretriz de anafilaxia.'),
  f.tf('far-16', 2, 'Nitratos, como a nitroglicerina, não devem ser usados por quem tomou sildenafila recentemente.', true,
    'A associação pode causar hipotensão grave.', BULA),
  f.mc('far-17', 1, 'Quando o omeprazol deve ser tomado, em geral?', ['Em jejum, cerca de 30 minutos antes do café da manhã', 'Junto com o jantar', 'Logo antes de dormir, após a ceia', 'Só quando houver dor'],
    'Ele age melhor quando tomado antes da primeira refeição.', BULA),
  f.tf('far-18', 1, 'O paciente pode parar o antibiótico assim que se sentir melhor.', false,
    'O tratamento segue pelo tempo prescrito, para evitar recaída e resistência bacteriana.', FARMA),
];
