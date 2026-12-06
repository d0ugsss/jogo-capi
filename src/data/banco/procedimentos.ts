import type { Questao } from '../../types';
import { criar } from './criar';

const POTTER = 'Potter e Perry, Fundamentos de Enfermagem.';
const IRAS = 'ANVISA, Medidas de Prevenção de Infecção Relacionada à Assistência à Saúde (2017).';
const p = criar('procedimentos');

export const PROCEDIMENTOS: Questao[] = [
  p.mc('proc-01', 1, 'Como se mede o comprimento da sonda nasogástrica a ser introduzido?', [
    'Ponta do nariz → lóbulo da orelha → apêndice xifoide',
    'Boca → umbigo',
    'Lóbulo da orelha → umbigo',
    'Ponta do nariz → cicatriz umbilical',
  ], 'A medida nariz-orelha-xifoide (NEX) estima a distância até o estômago. Marque a sonda antes de introduzir.', POTTER),
  p.tf('proc-02', 2, 'Auscultar o ar injetado pela sonda é suficiente, sozinho, para confirmar que ela está no estômago.', false,
    'A ausculta não é confiável isoladamente. O raio X é o método mais seguro, sobretudo para sondas de alimentação.', POTTER),
  p.tf('proc-03', 1, 'A sondagem vesical de demora é feita com técnica asséptica e material estéril.', true,
    'A técnica asséptica reduz o risco de infecção urinária associada ao cateter.', IRAS),
  p.tf('proc-04', 2, 'No âmbito da equipe de enfermagem, a inserção de cateter vesical é privativa do enfermeiro.', true,
    'Prevista na Resolução COFEN 450/2013, pelos riscos do procedimento.', 'Resolução COFEN nº 450/2013 (cateterismo vesical).'),
  p.tf('proc-05', 1, 'A bolsa coletora de urina deve ficar abaixo do nível da bexiga e sem encostar no chão.', true,
    'Evita refluxo de urina e contaminação. Mantenha o sistema fechado.', IRAS),
  p.mc('proc-06', 2, 'No homem, onde se fixa o cateter vesical de demora?', ['Na região hipogástrica (abdome)', 'Na face interna da coxa', 'Na região glútea', 'Não precisa fixar'],
    'No homem, fixar no abdome evita lesão no ângulo penoescrotal. Na mulher, fixa-se na face interna da coxa, sempre sem tração.', POTTER),
  p.mc('proc-07', 2, 'Qual dispositivo oferece oxigênio com fração inspirada (FiO2) precisa e controlada?', ['Máscara de Venturi', 'Cateter nasal tipo óculos', 'Máscara simples', 'Cateter nasofaríngeo'],
    'As válvulas coloridas da Venturi definem a FiO2 conforme o fluxo indicado.', POTTER),
  p.mc('proc-08', 2, 'Qual dispositivo entrega as maiores concentrações de oxigênio sem ventilação mecânica?', ['Máscara com reservatório (não reinalante)', 'Cateter nasal tipo óculos', 'Máscara de Venturi a 24%', 'Nebulização simples'],
    'O fluxo deve manter a bolsa reservatório inflada durante a inspiração.', POTTER),
  p.mc('proc-09', 2, 'Quanto tempo, no máximo, deve durar cada passagem da sonda na aspiração de vias aéreas?', ['10 a 15 segundos', '30 a 45 segundos', '1 minuto', '2 minutos'],
    'Aspiração longa causa hipoxemia. Oxigene antes e entre as passagens, se indicado.', POTTER),
  p.mc('proc-10', 1, 'Qual o local mais indicado para a punção da glicemia capilar?', ['Lateral da polpa digital', 'Centro da polpa digital', 'Lóbulo da orelha, sempre', 'Dorso da mão'],
    'A lateral do dedo tem menos terminações nervosas: dói menos.', POTTER),
  p.mc('proc-11', 2, 'Em adultos, quais veias são preferidas para punção venosa periférica?', ['Membros superiores', 'Membros inferiores', 'Veia jugular externa', 'Veias do pé'],
    'Membros inferiores têm mais risco de trombose e flebite.', IRAS),
  p.tf('proc-12', 3, 'Em adultos, não é necessário trocar o cateter venoso periférico em intervalos menores que 96 horas, se não houver complicação.', true,
    'A troca é feita se houver flebite, infiltração, obstrução ou suspeita de infecção.', IRAS),
  p.par('proc-13', 3, 'Cateter venoso central: associe a cobertura ao prazo de troca.', [
    ['Gaze e fita', 'A cada 48 horas'],
    ['Filme transparente', 'A cada 7 dias'],
    ['Cobertura suja ou solta', 'Imediatamente'],
  ], 'Troque antes do prazo sempre que estiver úmida, suja ou descolando.', IRAS),
  p.par('proc-14', 2, 'Associe a posição à descrição.', [
    ['Fowler', 'Cabeceira elevada, entre 45° e 60°'],
    ['Trendelenburg', 'Cabeça mais baixa que os pés'],
    ['Sims', 'Lateral esquerda, perna direita fletida'],
    ['Litotomia', 'Dorsal, pernas fletidas e afastadas'],
  ], 'A litotomia é a posição ginecológica; Sims é usada para enema e exame retal.', POTTER),
  p.mc('proc-15', 1, 'Qual a posição indicada para aplicar um enema (lavagem intestinal)?', ['Sims (lateral esquerda)', 'Prona', 'Trendelenburg', 'Fowler alta'],
    'O lado esquerdo segue a anatomia do sigmoide e facilita a entrada da solução.', POTTER),
  p.tf('proc-16', 2, 'Em paciente sob ventilação mecânica, manter a cabeceira entre 30° e 45° ajuda a prevenir pneumonia.', true,
    'Faz parte do pacote de prevenção de pneumonia associada à ventilação mecânica.', IRAS),
  p.tf('proc-17', 1, 'No banho no leito, a limpeza vai do local mais limpo para o mais sujo, e os olhos são limpos do canto interno para o externo.', true,
    'Assim se evita levar sujidade para áreas mais limpas.', POTTER),
  p.tf('proc-18', 1, 'Depois de uma tentativa de punção sem sucesso, o mesmo cateter pode ser usado de novo.', false,
    'Cada tentativa usa um cateter novo e estéril.', IRAS),
];
