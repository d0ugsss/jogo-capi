import type { Questao } from '../../types';
import { criar } from './criar';

const PROT = 'Ministério da Saúde/ANVISA, Protocolo de segurança na prescrição, uso e administração de medicamentos (2013).';
const IDENT = 'Ministério da Saúde/ANVISA, Protocolo de identificação do paciente (2013).';
const ISMP = 'ISMP Brasil, boletins de prevenção de erros de medicação.';
const POTTER = 'Potter e Perry, Fundamentos de Enfermagem.';
const SBD = 'Sociedade Brasileira de Diabetes, Diretriz (técnica de aplicação de insulina).';
const PNI = 'Ministério da Saúde, Manual de Normas e Procedimentos para Vacinação.';

const a = criar('adm-segura');

export const ADM_SEGURA: Questao[] = [
  a.mc('adm-01', 1, 'Quantos são os "certos" da administração de medicamentos no protocolo do Ministério da Saúde?', ['9', '5', '7', '13'],
    'Paciente, medicamento, via, hora, dose, registro, orientação, forma e resposta certos.', PROT),
  a.tf('adm-02', 1, 'Registro certo e orientação correta fazem parte dos certos da administração de medicamentos.', true,
    'Os 9 certos incluem registro, orientação, forma e resposta, além dos 5 clássicos.', PROT),
  a.mc('adm-03', 1, 'Qual destes NÃO deve ser usado para identificar o paciente?', ['Número do leito', 'Nome completo', 'Data de nascimento', 'Nome completo da mãe'],
    'Leito e quarto mudam; use ao menos 2 identificadores, como nome completo e data de nascimento.', IDENT),
  a.tf('adm-04', 1, 'Antes de administrar um medicamento, a identidade do paciente deve ser confirmada com pelo menos dois identificadores.', true,
    'Confirme nome completo e outro dado (data de nascimento, nome da mãe ou prontuário) com a pulseira e a prescrição.', IDENT),
  a.mc('adm-05', 1, 'Qual o ângulo da agulha na injeção intradérmica?', ['10 a 15°', '45°', '90°', '30 a 40°'],
    'A intradérmica é quase paralela à pele, com o bisel para cima, formando uma pápula.', POTTER),
  a.mc('adm-06', 1, 'Qual o ângulo da agulha na injeção intramuscular?', ['90°', '15°', '30°', '60°'],
    'A IM é feita a 90° para alcançar o músculo.', POTTER),
  a.mc('adm-07', 2, 'Qual região é considerada a mais segura para injeção IM em adultos, por ficar longe de grandes vasos e nervos?', ['Ventroglútea', 'Dorsoglútea', 'Deltoide', 'Face anterior da coxa'],
    'A ventroglútea (Hochstetter) tem musculatura espessa e fica longe do nervo isquiático.', POTTER),
  a.mc('adm-08', 2, 'Na delimitação da região ventroglútea (Hochstetter), o dedo indicador fica sobre:', ['A espinha ilíaca anterossuperior', 'O trocânter maior', 'A crista ilíaca posterior', 'A tuberosidade isquiática'],
    'A palma fica sobre o trocânter maior, o indicador na espinha ilíaca anterossuperior e o médio se afasta formando um V; aplica-se no centro do V.', POTTER),
  a.mc('adm-09', 2, 'Ao misturar insulina regular e NPH na mesma seringa, qual se aspira primeiro?', ['A regular (transparente)', 'A NPH (leitosa)', 'Tanto faz', 'Nenhuma: elas nunca podem ser misturadas'],
    'Aspira-se primeiro a regular para não contaminar o frasco dela com NPH.', SBD),
  a.tf('adm-10', 2, 'A insulina NPH pode ser administrada por via endovenosa em emergências.', false,
    'A NPH é uma suspensão e nunca vai na veia. Na emergência, usa-se a insulina regular EV.', SBD),
  a.tf('adm-11', 1, 'Cloreto de potássio concentrado nunca deve ser administrado em bolus endovenoso.', true,
    'KCl concentrado em bolus pode causar parada cardíaca. Sempre diluído, em infusão controlada.', ISMP),
  a.tf('adm-12', 2, 'A penicilina G benzatina pode ser dada por via endovenosa se for bem diluída.', false,
    'A benzatina é exclusivamente intramuscular profunda (preferência pela ventroglútea).', 'Ministério da Saúde, PCDT para Atenção Integral às Pessoas com IST.'),
  a.mc('adm-13', 2, 'Qual a forma recomendada de escrever uma dose?', ['0,5 mg', ',5 mg', '5,0 mg (para dizer 5 mg)', '10 U de insulina'],
    'Use zero antes da vírgula e nunca zero depois dela (5,0 pode ser lido como 50). Escreva "unidades" por extenso.', ISMP),
  a.tf('adm-14', 2, 'Comprimidos de liberação prolongada ou com revestimento entérico podem ser triturados para dar por sonda.', false,
    'Triturar destrói o mecanismo de liberação: pode causar dose tóxica de uma vez ou inativar o fármaco. Consulte a farmácia.', ISMP),
  a.mc('adm-15', 1, 'Qual a via de administração da vacina BCG?', ['Intradérmica', 'Subcutânea', 'Intramuscular', 'Oral'],
    'A BCG é intradérmica, na inserção inferior do deltoide direito.', PNI),
  a.tf('adm-16', 1, 'A via sublingual permite absorção rápida e evita a primeira passagem pelo fígado.', true,
    'A mucosa sob a língua é muito vascularizada e drena direto para a circulação sistêmica.', POTTER),
  a.par('adm-17', 2, 'Associe a via ao ângulo da agulha.', [
    ['Intradérmica', '10 a 15°'],
    ['Subcutânea', '45° ou 90°, conforme agulha e tecido'],
    ['Intramuscular', '90°'],
  ], 'Na subcutânea, agulha curta (4 a 8 mm) em geral vai a 90°; com agulha mais longa ou pouco tecido, 45°.', POTTER),
  a.tf('adm-18', 2, 'Ordens verbais devem se restringir a urgências, e quem recebe deve repetir em voz alta o que ouviu para confirmar.', true,
    'A confirmação em voz alta evita erro de nome e de dose; a prescrição é registrada assim que possível.', PROT),
  a.mc('adm-19', 2, 'Como o ISMP recomenda escrever nomes parecidos, como dopamina e dobutamina?', ['Com letras maiúsculas em parte do nome: DOPamina e DOBUTamina', 'Com abreviações: DPM e DBT', 'Só pelo nome comercial', 'Em cores diferentes'],
    'A grafia com letras maiúsculas destaca a parte diferente dos nomes semelhantes.', ISMP),
  a.tf('adm-20', 1, 'Depois da heparina subcutânea, deve-se massagear o local para melhorar a absorção.', false,
    'Não se massageia: aumenta o risco de hematoma.', POTTER),
  a.lac('adm-21', 1, 'O teste tuberculínico (PPD) é aplicado por via ____.', ['intradérmica', 'subcutânea', 'intramuscular', 'endovenosa'],
    'O PPD é intradérmico, na face anterior do antebraço.', POTTER),
];

const CALC = 'Cálculo de medicação: 1 mL = 20 gotas = 60 microgotas.';
const c = criar('calculo');

export const CALCULO: Questao[] = [
  c.mc('calc-01', 1, 'No equipo de macrogotas, 1 mL corresponde a quantas gotas?', ['20 gotas', '10 gotas', '15 gotas', '60 gotas'],
    '1 mL = 20 gotas = 60 microgotas.', CALC),
  c.mc('calc-02', 1, '1 gota corresponde a quantas microgotas?', ['3', '2', '10', '20'],
    '1 mL = 20 gotas = 60 microgotas, então 1 gota = 3 microgotas.', CALC),
  c.mc('calc-03', 1, '1 mL corresponde a quantas microgotas?', ['60', '20', '30', '100'],
    '1 mL = 60 microgotas.', CALC),
  c.tf('calc-04', 1, 'Em macrogotas, com o tempo em horas, usa-se: gotas/min = volume ÷ (tempo × 3).', true,
    'O "× 3" vem de 60 minutos ÷ 20 gotas por mL.', CALC),
  c.tf('calc-05', 2, 'Em microgotas, o número de microgotas por minuto é igual ao número de mL por hora.', true,
    'Microgotas/min = volume ÷ horas, que é o mesmo que mL/h.', CALC),
  c.mc('calc-06', 2, 'O soro glicosado a 5% contém, em cada 100 mL:', ['5 g de glicose', '0,5 g de glicose', '50 g de glicose', '5 mg de glicose'],
    'P% significa P gramas em 100 mL.', 'Concentração percentual (g/100 mL).'),
  c.mc('calc-07', 1, 'Qual a concentração padrão das insulinas usadas no Brasil?', ['100 UI/mL', '10 UI/mL', '40 UI/mL', '1.000 UI/mL'],
    'As insulinas U-100 têm 100 UI em cada mL; a seringa de insulina é graduada em UI.', SBD),
  c.lac('calc-08', 1, '1 mg equivale a ____ microgramas.', ['1.000', '100', '10', '10.000'],
    '1 g = 1.000 mg e 1 mg = 1.000 mcg.', CALC),
];
