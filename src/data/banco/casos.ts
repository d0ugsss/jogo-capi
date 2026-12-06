import type { CasoClinico } from '../../types';
import { criar } from './criar';

const SSC = 'Surviving Sepsis Campaign 2026; ILAS, protocolo gerenciado de sepse.';
const DEN = 'Ministério da Saúde, Dengue: diagnóstico e manejo clínico, 6ª edição (2024).';
const SBD = 'Sociedade Brasileira de Diabetes, Diretriz 2024 (hipoglicemia).';
const HAS = 'Diretriz Brasileira de Hipertensão Arterial 2025.';
const PN = 'Ministério da Saúde, Caderno de Atenção Básica nº 32 (pré-natal de baixo risco).';
const CAL = 'Ministério da Saúde, Calendário Nacional de Vacinação da gestante (2026).';
const AHA = 'American Heart Association, Diretrizes de RCP e ACE 2025.';

const ps = criar('casos-ps');
const enf = criar('casos-enfermaria');
const aps = criar('casos-aps');
const mat = criar('casos-maternidade');
const ped = criar('casos-pediatria');

export const CASOS: CasoClinico[] = [
  {
    id: 'rosa', tema: 'casos-ps', titulo: 'Dona Rosa',
    contexto: 'Dona Rosa, 72 anos, 60 kg, está no 2º dia de pós-operatório de cirurgia abdominal. Está confusa. FC 112 bpm, FR 24 irpm, temperatura 38,6 °C, PA 92/58 mmHg.',
    etapas: [
      ps.mc('rosa-1', 2, 'Qual a sua principal suspeita?', ['Sepse: acionar o protocolo', 'Ansiedade pelo pós-operatório', 'Dor mal controlada, apenas', 'Efeito normal da anestesia'],
        'Infecção provável com sinais de disfunção (confusão, taquipneia, hipotensão) indica suspeita de sepse.', SSC),
      ps.mc('rosa-2', 2, 'O antibiótico foi prescrito. O que deve ser coletado ANTES dele, sem atrasá-lo?', ['Hemoculturas', 'Urina tipo 1 apenas', 'Raio X de tórax', 'Nada: o antibiótico vem primeiro sempre'],
        'Hemoculturas (e lactato) antes do antibiótico, desde que não atrasem sua administração.', SSC),
      { ...ps.calc('rosa-3', 2, 'Calcule a PAM de Dona Rosa (PA 92/58 mmHg).', 69.33, 'mmHg',
        'PAM = (PAS + 2 × PAD) ÷ 3 = (92 + 116) ÷ 3 ≈ 69 mmHg.', SSC, 0.5), mostrar: '≈ 69 mmHg' },
      ps.calc('rosa-4', 2, 'A prescrição é de 30 mL/kg de cristaloide. Quantos mL Dona Rosa deve receber?', 1800, 'mL',
        '30 mL × 60 kg = 1.800 mL, nas primeiras 3 horas, com reavaliação.', SSC),
      ps.mc('rosa-5', 3, 'Após o volume, a PAM segue em 58 mmHg. O que se espera a seguir?', ['Iniciar norepinefrina, mirando PAM de 65 mmHg', 'Aguardar 6 horas', 'Suspender o antibiótico', 'Dar mais 100 mL/kg de soro'],
        'Hipotensão que persiste após volume é choque séptico: vasopressor, com norepinefrina como primeira escolha.', SSC),
    ],
  },
  {
    id: 'joao', tema: 'casos-ps', titulo: 'Sr. João',
    contexto: 'Sr. João, 45 anos, 70 kg, está no 5º dia de febre por dengue. Agora tem dor abdominal intensa e contínua e vomita tudo o que bebe. PA 120/80 mmHg, sem sinais de choque.',
    etapas: [
      ps.mc('joao-1', 2, 'Em que grupo de manejo da dengue ele se encaixa?', ['Grupo C', 'Grupo A', 'Grupo B', 'Grupo D'],
        'Sinais de alarme sem choque = grupo C: tratamento em leito de internação.', DEN),
      ps.calc('joao-2', 2, 'Expansão de 10 mL/kg na 1ª hora. Quantos mL ele recebe?', 700, 'mL',
        '10 mL × 70 kg = 700 mL na primeira hora.', DEN),
      ps.mc('joao-3', 1, 'Qual solução é usada nessa expansão?', ['Soro fisiológico 0,9% (ou Ringer lactato)', 'Soro glicosado 5%', 'Água destilada', 'Soro glicosado 50%'],
        'Usa-se cristaloide isotônico.', DEN),
      ps.tf('joao-4', 2, 'Se não houver melhora após a reavaliação, a fase de expansão pode ser repetida até 3 vezes.', true,
        'Sem melhora após 3 expansões, o paciente é conduzido como grupo D.', DEN),
      ps.calc('joao-5', 2, 'Qual a diurese mínima esperada, em mL/h, para ele (meta de 1 mL/kg/h)?', 70, 'mL/h',
        '1 mL × 70 kg = 70 mL por hora.', DEN),
      ps.mc('joao-6', 1, 'Ele pede algo para a febre. O que é indicado?', ['Dipirona ou paracetamol', 'Ácido acetilsalicílico', 'Ibuprofeno', 'Nimesulida'],
        'AAS e anti-inflamatórios são contraindicados na dengue pelo risco de sangramento.', DEN),
    ],
  },
  {
    id: 'antonio', tema: 'casos-enfermaria', titulo: 'Sr. Antônio',
    contexto: 'Sr. Antônio, 68 anos, diabético em uso de insulina, está internado na clínica médica. Às 10 h, você o encontra suado, trêmulo e um pouco confuso, mas acordado e conseguindo engolir.',
    etapas: [
      enf.mc('antonio-1', 1, 'Qual a primeira ação?', ['Medir a glicemia capilar', 'Aplicar a insulina das 11 h', 'Deixá-lo dormir', 'Oferecer o almoço mais tarde'],
        'Sudorese, tremor e confusão em quem usa insulina sugerem hipoglicemia: confirme com glicemia capilar.', SBD),
      enf.mc('antonio-2', 1, 'A glicemia é 52 mg/dL. Abaixo de que valor se define hipoglicemia?', ['70 mg/dL', '100 mg/dL', '40 mg/dL', '126 mg/dL'],
        'Abaixo de 70 mg/dL é hipoglicemia; abaixo de 54 mg/dL, hipoglicemia clinicamente importante (nível 2).', SBD),
      enf.mc('antonio-3', 2, 'Ele está acordado e engole bem. Qual a conduta?', ['Dar 15 g de carboidrato de ação rápida e medir de novo em 15 minutos', 'Glicose a 50% EV de imediato', 'Esperar o almoço', 'Dar chocolate e medir no dia seguinte'],
        'Regra dos 15: 15 g de carboidrato rápido (como meio copo de suco ou refrigerante comum) e nova glicemia em 15 minutos.', SBD),
      enf.tf('antonio-4', 2, 'Se ele estivesse inconsciente, o certo seria dar açúcar pela boca.', false,
        'Inconsciente não recebe nada pela boca (risco de aspiração): glicose EV ou glucagon, conforme protocolo.', SBD),
    ],
  },
  {
    id: 'lucia', tema: 'casos-aps', titulo: 'Dona Lúcia',
    contexto: 'Dona Lúcia, 50 anos, vem à UBS para consulta. Pesa 80 kg e mede 1,60 m. Chegou caminhando apressada.',
    etapas: [
      aps.mc('lucia-1', 1, 'Antes de medir a PA, o que fazer?', ['Deixá-la sentada em repouso por 3 a 5 minutos', 'Medir imediatamente, em pé', 'Pedir que cruze as pernas', 'Medir sobre a manga da blusa'],
        'Repouso de 3 a 5 minutos, sentada, costas apoiadas, pernas descruzadas e braço na altura do coração.', HAS),
      aps.mc('lucia-2', 2, 'Em duas consultas, a PA ficou em 150/95 mmHg. Como se classifica?', ['Hipertensão estágio 1', 'Pré-hipertensão', 'Hipertensão estágio 2', 'Normal'],
        'Estágio 1: 140–159 e/ou 90–99 mmHg.', HAS),
      aps.calc('lucia-3', 1, 'Calcule o IMC de Dona Lúcia (80 kg, 1,60 m).', 31.25, 'kg/m²',
        'IMC = 80 ÷ (1,60 × 1,60) = 80 ÷ 2,56 ≈ 31,3 kg/m²: obesidade grau I (30 a 34,9).', 'OMS, classificação do IMC.', 0.15),
      aps.mc('lucia-4', 2, 'Qual a meta de PA para ela pela diretriz de 2025?', ['Abaixo de 130/80 mmHg', 'Abaixo de 140/90 mmHg', 'Abaixo de 150/100 mmHg', 'Abaixo de 110/70 mmHg'],
        'A meta geral passou a ser menos de 130/80 mmHg, quando tolerado.', HAS),
    ],
  },
  {
    id: 'carla', tema: 'casos-maternidade', titulo: 'Carla',
    contexto: 'Carla, 26 anos, primeira gestação, vem à consulta de pré-natal. A data da última menstruação (DUM) foi 10/03/2026. Hoje está com 22 semanas.',
    etapas: [
      mat.mc('carla-1', 2, 'Pela regra de Naegele, qual a data provável do parto?', ['17/12/2026', '10/12/2026', '17/01/2027', '03/12/2026'],
        'DUM de janeiro a março: soma 7 dias e 9 meses. 10/03 + 7 dias = 17/03; + 9 meses = 17/12/2026.', PN),
      mat.mc('carla-2', 2, 'Com 22 semanas, qual vacina ela já pode receber?', ['dTpa', 'VSR (vírus sincicial respiratório)', 'Febre amarela, sempre', 'Tríplice viral'],
        'A dTpa é a partir da 20ª semana; a VSR, a partir da 28ª. Vacinas de vírus vivo, como a tríplice viral, não são feitas na gestação.', CAL),
      mat.mc('carla-3', 3, 'Com 32 semanas, Carla tem PA 150/100 mmHg, dor de cabeça e vê "pontos brilhantes". Qual a suspeita?', ['Pré-eclâmpsia com sinais de gravidade', 'Ansiedade da gestação', 'Enxaqueca simples', 'Hipotensão postural'],
        'Hipertensão após 20 semanas com cefaleia e alterações visuais sugere pré-eclâmpsia grave: encaminhar com urgência.', PN),
      mat.mc('carla-4', 3, 'Qual medicamento é usado para prevenir e tratar a convulsão da eclâmpsia?', ['Sulfato de magnésio', 'Diazepam', 'Fenitoína', 'Ocitocina'],
        'O sulfato de magnésio é a droga de escolha; monitore reflexos, respiração e diurese.', 'Ministério da Saúde, Manual de gestação de alto risco (2022).'),
    ],
  },
  {
    id: 'theo', tema: 'casos-pediatria', titulo: 'Bebê Theo',
    contexto: 'Theo, 8 meses, estava comendo quando de repente parou de chorar, não consegue tossir nem fazer som e está ficando arroxeado.',
    etapas: [
      ped.mc('theo-1', 1, 'O que está acontecendo?', ['Obstrução grave da via aérea por corpo estranho', 'Crise de birra', 'Febre alta', 'Cólica'],
        'Não conseguir tossir, chorar ou fazer som indica obstrução grave.', AHA),
      ped.mc('theo-2', 2, 'Qual a manobra correta para ele?', ['5 golpes nas costas e 5 compressões torácicas, repetindo', 'Compressões abdominais', 'Sacudir de cabeça para baixo', 'Varredura com o dedo'],
        'Em menores de 1 ano: golpes nas costas e compressões torácicas. Nunca compressões abdominais.', AHA),
      ped.tf('theo-3', 1, 'Você vê o objeto no fundo da boca, mas não consegue alcançá-lo. Deve tentar a varredura com o dedo às cegas.', false,
        'Retire apenas o que conseguir ver e pegar; a varredura às cegas pode empurrar o objeto.', AHA),
      ped.mc('theo-4', 2, 'Theo fica inconsciente. E agora?', ['Chamar ajuda e iniciar RCP', 'Continuar só os golpes nas costas', 'Esperar ele acordar', 'Dar água'],
        'Inconsciente: acione o socorro e inicie a RCP, olhando a boca antes das ventilações.', AHA),
    ],
  },
];
