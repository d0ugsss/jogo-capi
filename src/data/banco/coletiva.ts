import type { Questao } from '../../types';
import { criar } from './criar';

const DEN = 'Ministério da Saúde, Dengue: diagnóstico e manejo clínico, adulto e criança, 6ª edição (2024).';
const d = criar('transmissiveis');

export const DENGUE: Questao[] = [
  d.calc('den-01', 2, 'Dengue grupo A, adulto de 70 kg. Volume de hidratação oral por dia, em litros, pela regra de 60 mL/kg/dia?', 4.2, 'L',
    '60 mL × 70 kg = 4.200 mL = 4,2 L por dia.', DEN, 0.01),
  d.mc('den-02', 1, 'Qual o volume diário de hidratação oral para adultos com dengue no grupo A?', ['60 mL/kg/dia', '20 mL/kg/dia', '120 mL/kg/dia', '1 litro por dia, para todos'],
    'Um terço com sais de reidratação oral; o resto com água, sucos e chás.', DEN),
  d.mc('den-03', 2, 'Na hidratação oral do adulto com dengue, que parte do volume deve ser de sais de reidratação oral (SRO)?', ['1/3', '2/3', 'Todo o volume', 'Nenhuma'],
    'Um terço com SRO; os dois terços restantes com líquidos caseiros.', DEN),
  d.mc('den-04', 1, 'Qual antitérmico é indicado na dengue?', ['Paracetamol ou dipirona', 'Ácido acetilsalicílico', 'Ibuprofeno', 'Diclofenaco'],
    'AAS e anti-inflamatórios aumentam o risco de sangramento e devem ser evitados.', DEN),
  d.mc('den-05', 1, 'Qual destes é sinal de alarme na dengue?', ['Dor abdominal intensa e contínua', 'Febre de 38,5 °C', 'Dor atrás dos olhos', 'Manchas vermelhas pelo corpo'],
    'Outros sinais de alarme: vômitos persistentes, acúmulo de líquidos, hipotensão postural, sangramento de mucosa, letargia, fígado aumentado e hematócrito subindo.', DEN),
  d.tf('den-06', 2, 'No grupo C da dengue, a expansão inicial é de 10 mL/kg de soro fisiológico 0,9% na primeira hora.', true,
    'Depois, reavaliação clínica; a expansão pode ser repetida até 3 vezes.', DEN),
  d.mc('den-07', 3, 'Dengue grupo D (choque). Como é a expansão inicial?', ['20 mL/kg em 20 minutos', '10 mL/kg em 1 hora', '60 mL/kg em 24 horas', '5 mL/kg em 2 horas'],
    'Pode ser repetida até 3 vezes, com reavaliação a cada etapa.', DEN),
  d.mc('den-08', 2, 'Na prova do laço do adulto, a partir de quantas petéquias o teste é positivo?', ['20 ou mais', '5 ou mais', '10 ou mais', '50 ou mais'],
    'Adulto: 20 ou mais; criança: 10 ou mais, no quadrado de 2,5 cm de lado.', DEN),
  d.mc('den-09', 2, 'Por quanto tempo o manguito fica insuflado na prova do laço?', ['5 minutos no adulto e 3 na criança', '1 minuto em todos', '10 minutos no adulto e 5 na criança', '30 segundos'],
    'O manguito é insuflado até o valor médio entre a sistólica e a diastólica.', DEN),
  d.calc('den-10', 2, 'Prova do laço: PA de 100/60 mmHg. Até quantos mmHg o manguito deve ser insuflado?', 80, 'mmHg',
    'Valor médio: (100 + 60) ÷ 2 = 80 mmHg.', DEN),
  d.tf('den-11', 3, 'Na dengue, pressão arterial convergente (diferença entre sistólica e diastólica menor que 20 mmHg) é sinal de choque.', true,
    'Ex.: PA de 90/80 mmHg. Outros sinais: pulso fraco, enchimento capilar lento e extremidades frias.', DEN),
  d.lac('den-12', 2, 'Na reidratação da dengue, uma das metas é diurese de pelo menos ____ mL/kg/h.', ['1', '0,1', '5', '10'],
    'Ex.: paciente de 70 kg deve urinar ao menos 70 mL por hora.', DEN),
];

const CAL = 'Ministério da Saúde, Calendário Nacional de Vacinação da gestante (atualizado em janeiro de 2026).';
const v = criar('imunizacao');

export const IMUNIZACAO: Questao[] = [
  v.mc('imu-01', 2, 'A partir de que semana de gestação a vacina contra o vírus sincicial respiratório (VSR) é oferecida à gestante?', ['28ª semana', '12ª semana', '20ª semana', '36ª semana'],
    'Dose única a partir da 28ª semana, para proteger o bebê nos primeiros meses de vida.', CAL),
  v.mc('imu-02', 2, 'A partir de que semana a gestante recebe a dTpa?', ['20ª semana', '12ª semana', '28ª semana', 'Somente após o parto'],
    'A dTpa é feita em cada gestação, a partir da 20ª semana, para proteger o bebê contra a coqueluche.', CAL),
  v.tf('imu-03', 1, 'A gestante deve receber a dTpa em todas as gestações.', true,
    'Os anticorpos passam ao bebê pela placenta; por isso a dose se repete a cada gestação.', CAL),
  v.tf('imu-04', 1, 'A vacina influenza pode ser aplicada em qualquer fase da gestação.', true,
    'A gestante é grupo prioritário para influenza.', CAL),
  v.mc('imu-05', 2, 'Qual o esquema da vacina hepatite B para quem nunca foi vacinado?', ['3 doses: 0, 1 e 6 meses', 'Dose única', '2 doses com 30 dias', '4 doses mensais'],
    'Na gestante, completa-se o esquema conforme a situação vacinal.', CAL),
];
