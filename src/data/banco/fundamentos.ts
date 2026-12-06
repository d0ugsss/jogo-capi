import type { Questao } from '../../types';
import { criar } from './criar';

const POTTER = 'Potter e Perry, Fundamentos de Enfermagem.';
const HAS25 = 'Diretriz Brasileira de Hipertensão Arterial 2025 (SBC, SBH, SBN).';
const HASTEC = 'Diretrizes Brasileiras de Hipertensão Arterial (SBC), técnica de medida da PA.';
const GLASGOW = 'Escala de Coma de Glasgow, atualização de 2014 (Teasdale et al.).';

const v = criar('sinais-vitais');

export const SINAIS_VITAIS: Questao[] = [
  v.mc('sv-01', 1, 'Qual a frequência cardíaca de repouso considerada normal em adultos?', ['60 a 100 bpm', '40 a 60 bpm', '100 a 140 bpm', '80 a 120 bpm'],
    'Abaixo de 60 é bradicardia; acima de 100, taquicardia.', POTTER),
  v.mc('sv-02', 1, 'Qual a frequência respiratória considerada normal em adultos?', ['12 a 20 irpm', '8 a 12 irpm', '20 a 28 irpm', '30 a 40 irpm'],
    'Abaixo de 12 é bradipneia; acima de 20, taquipneia.', POTTER),
  v.lac('sv-03', 1, 'Frequência cardíaca acima de 100 bpm em adulto em repouso chama-se ____.', ['taquicardia', 'bradicardia', 'taquipneia', 'bradipneia'],
    'Taqui = rápido; cardia = coração.', POTTER),
  v.lac('sv-04', 1, 'Frequência respiratória abaixo de 12 irpm em adulto chama-se ____.', ['bradipneia', 'taquipneia', 'apneia', 'bradicardia'],
    'Bradi = lento; pneia = respiração. Apneia é a ausência de respiração.', POTTER),
  v.tf('sv-05', 1, 'A pressão de pulso é a diferença entre a pressão sistólica e a diastólica.', true,
    'Ex.: PA 120/80 tem pressão de pulso de 40 mmHg.', POTTER),
  v.mc('sv-06', 1, 'Pela diretriz brasileira de 2025, como se classifica a PA de 125/82 mmHg?', ['Pré-hipertensão', 'Normal', 'Hipertensão estágio 1', 'Hipertensão estágio 2'],
    'Desde 2025, 120–139 e/ou 80–89 mmHg é pré-hipertensão. Normal é abaixo de 120/80.', HAS25),
  v.mc('sv-07', 2, 'A partir de que valor, no consultório, a PA é classificada como hipertensão (diretriz 2025)?', ['140/90 mmHg ou mais', '130/80 mmHg ou mais', '120/80 mmHg ou mais', '160/100 mmHg ou mais'],
    'Hipertensão continua a partir de 140/90 mmHg, confirmada em mais de uma ocasião.', HAS25),
  v.tf('sv-08', 2, 'A meta de tratamento da diretriz brasileira de 2025 é PA abaixo de 130/80 mmHg para todos os hipertensos, quando tolerado.', true,
    'A diretriz de 2025 unificou a meta em menos de 130/80 mmHg.', HAS25),
  v.tf('sv-09', 1, 'Para medir a PA, o paciente fica sentado, pernas descruzadas, costas apoiadas e braço na altura do coração.', true,
    'Braço abaixo do coração superestima a PA; acima, subestima.', HASTEC),
  v.mc('sv-10', 2, 'Quanto tempo o paciente deve repousar antes da medida da PA?', ['3 a 5 minutos', '30 segundos', '15 a 20 minutos', 'Não precisa repousar'],
    'Repouso de 3 a 5 minutos, sentado, em ambiente calmo; bexiga vazia e sem café, cigarro ou exercício antes.', HASTEC),
  v.tf('sv-11', 2, 'Na primeira consulta, a PA deve ser medida nos dois braços; nas seguintes, usa-se o braço com o valor mais alto.', true,
    'Diferenças entre os braços podem indicar doença arterial; o braço de maior valor passa a ser a referência.', HASTEC),
  v.mc('sv-12', 2, 'A largura da bolsa do manguito deve corresponder a cerca de quanto da circunferência do braço?', ['40%', '20%', '60%', '80%'],
    'Largura de cerca de 40% e comprimento envolvendo pelo menos 80% do braço. Manguito pequeno superestima a PA.', HASTEC),
  v.tf('sv-13', 2, 'Hipotensão ortostática é a queda de pelo menos 20 mmHg na sistólica ou 10 mmHg na diastólica até 3 minutos após ficar em pé.', true,
    'Mede-se deitado e depois em pé; é causa comum de tontura e quedas em idosos.', HASTEC),
  v.mc('sv-14', 2, 'Que padrão respiratório, profundo e rápido, é típico da cetoacidose diabética?', ['Kussmaul', 'Cheyne-Stokes', 'Biot', 'Bradipneia'],
    'A respiração de Kussmaul tenta eliminar CO2 para compensar a acidose metabólica.', POTTER),
  v.mc('sv-15', 2, 'Que padrão respiratório tem ciclos de aumento e diminuição da amplitude, intercalados com apneia?', ['Cheyne-Stokes', 'Kussmaul', 'Biot', 'Taquipneia'],
    'Cheyne-Stokes aparece na insuficiência cardíaca grave e em lesões neurológicas.', POTTER),
  v.tf('sv-16', 2, 'Na intoxicação por monóxido de carbono, o oxímetro de pulso pode mostrar saturação falsamente normal.', true,
    'O oxímetro comum não distingue a carboxi-hemoglobina da oxi-hemoglobina.', POTTER),
  v.mc('sv-17', 2, 'Em paciente com DPOC e retenção de CO2, qual a faixa-alvo usual de SpO2?', ['88 a 92%', '94 a 98%', '100%', '80 a 85%'],
    'Oxigênio em excesso pode piorar a retenção de CO2 nesses pacientes.', 'British Thoracic Society, Guideline for oxygen use in adults (2017).'),
  v.lac('sv-18', 1, 'Pupilas de tamanhos diferentes caracterizam ____.', ['anisocoria', 'miose', 'midríase', 'isocoria'],
    'Miose = pupila contraída; midríase = dilatada; isocoria = pupilas iguais.', POTTER),
  v.mc('sv-19', 1, 'Quais as pontuações mínima e máxima da Escala de Coma de Glasgow?', ['3 e 15', '0 e 15', '1 e 10', '3 e 12'],
    'Abertura ocular (1 a 4) + resposta verbal (1 a 5) + resposta motora (1 a 6).', GLASGOW),
  v.tf('sv-20', 1, 'A dor é considerada o quinto sinal vital.', true,
    'Deve ser avaliada e registrada junto com os demais sinais vitais, por exemplo com a escala numérica de 0 a 10.', POTTER),
];

const ANV = 'ANVISA, Segurança do Paciente: higienização das mãos.';
const PREC = 'ANVISA e CDC, precauções padrão e baseadas na transmissão.';
const NR32 = 'Norma Regulamentadora NR-32 (segurança e saúde no trabalho em serviços de saúde).';
const PEP = 'Ministério da Saúde, PCDT de Profilaxia Pós-Exposição (PEP) ao HIV, IST e hepatites virais.';
const b = criar('biosseguranca');

export const BIOSSEGURANCA: Questao[] = [
  b.mc('bio-01', 1, 'Qual destes NÃO é um dos 5 momentos para a higiene das mãos?', ['Antes de entrar no hospital', 'Antes de tocar o paciente', 'Após risco de exposição a fluidos corporais', 'Após tocar superfícies próximas ao paciente'],
    'Os 5 momentos: antes de tocar o paciente, antes de procedimento limpo/asséptico, após exposição a fluidos, após tocar o paciente e após tocar superfícies próximas a ele.', ANV),
  b.mc('bio-02', 1, 'Quanto tempo dura a fricção antisséptica das mãos com preparação alcoólica?', ['20 a 30 segundos', '40 a 60 segundos', '5 segundos', '2 minutos'],
    'Com álcool, 20 a 30 s; com água e sabonete, 40 a 60 s.', ANV),
  b.mc('bio-03', 1, 'Quanto tempo dura a higienização simples das mãos com água e sabonete?', ['40 a 60 segundos', '20 a 30 segundos', '10 segundos', '3 minutos'],
    'Com água e sabonete, 40 a 60 s.', ANV),
  b.tf('bio-04', 2, 'Diante de Clostridioides difficile, a higiene das mãos deve ser feita com água e sabonete, porque o álcool não elimina os esporos.', true,
    'Mãos visivelmente sujas e contato com esporos pedem água e sabonete.', ANV),
  b.tf('bio-05', 1, 'O uso de luvas dispensa a higiene das mãos.', false,
    'Luvas podem ter microfuros e as mãos se contaminam ao retirá-las. Higienize antes e depois.', ANV),
  b.par('bio-06', 2, 'Associe a precaução ao EPI principal.', [
    ['Contato', 'Luvas e avental'],
    ['Gotículas', 'Máscara cirúrgica'],
    ['Aerossóis', 'Máscara PFF2/N95'],
  ], 'Na precaução para aerossóis, o paciente também fica em quarto privativo, de preferência com pressão negativa.', PREC),
  b.mc('bio-07', 2, 'Paciente com suspeita de tuberculose pulmonar. Qual precaução?', ['Aerossóis', 'Gotículas', 'Contato', 'Somente precaução padrão'],
    'Tuberculose pulmonar, sarampo e varicela exigem precaução para aerossóis (PFF2/N95).', PREC),
  b.mc('bio-08', 2, 'Meningite meningocócica nas primeiras 24 horas de tratamento. Qual precaução?', ['Gotículas', 'Aerossóis', 'Contato', 'Somente precaução padrão'],
    'Gotículas com máscara cirúrgica, até 24 h de antibiótico eficaz.', PREC),
  b.mc('bio-09', 2, 'Quais precauções para um paciente com varicela?', ['Aerossóis e contato', 'Só gotículas', 'Só contato', 'Somente precaução padrão'],
    'A varicela se transmite pelo ar e pelo contato com as lesões.', PREC),
  b.tf('bio-10', 1, 'As precauções padrão valem para todos os pacientes, qualquer que seja o diagnóstico.', true,
    'Todo sangue e fluido corporal é tratado como potencialmente infectante.', PREC),
  b.ord('bio-11', 2, 'Ordene a colocação dos EPI.', ['Higienizar as mãos', 'Avental', 'Máscara', 'Óculos ou protetor facial', 'Luvas'],
    'As luvas são colocadas por último, cobrindo o punho do avental.', 'CDC, sequência de paramentação; ANVISA, Nota Técnica 04/2020.'),
  b.tf('bio-12', 2, 'As luvas são o primeiro EPI a ser retirado, e a máscara, o último.', true,
    'As luvas são o item mais contaminado; a máscara sai por último, fora do quarto, pelas tiras.', 'CDC, sequência de desparamentação; ANVISA, Nota Técnica 04/2020.'),
  b.tf('bio-13', 1, 'Agulhas usadas devem ser reencapadas antes do descarte para evitar acidentes.', false,
    'A NR-32 proíbe o reencape e a desconexão manual de agulhas. Descarte direto na caixa de perfurocortantes.', NR32),
  b.par('bio-14', 2, 'Associe o grupo de resíduos ao tipo.', [
    ['Grupo A', 'Biológico (infectante)'],
    ['Grupo B', 'Químico'],
    ['Grupo C', 'Radioativo'],
    ['Grupo D', 'Comum'],
    ['Grupo E', 'Perfurocortante'],
  ], 'Classificação da RDC ANVISA 222/2018.', 'ANVISA, RDC nº 222/2018 (resíduos de serviços de saúde).'),
  b.mc('bio-15', 2, 'Acidente com agulha usada em paciente. Qual a primeira conduta no local?', ['Lavar com água e sabão, sem espremer', 'Espremer para sair sangue', 'Aplicar hipoclorito no corte', 'Fazer garrote acima do local'],
    'Lave com água e sabão (mucosa: soro ou água), não esprema, notifique e procure avaliação para profilaxia.', PEP),
  b.mc('bio-16', 3, 'A profilaxia pós-exposição ao HIV deve começar idealmente em até ____ e no máximo em ____.', ['2 horas; 72 horas', '24 horas; 7 dias', '12 horas; 48 horas', '30 minutos; 24 horas'],
    'Quanto antes, melhor: idealmente nas 2 primeiras horas, até 72 horas após a exposição.', PEP),
  b.tf('bio-17', 1, 'A NR-32 proíbe o uso de adornos por trabalhadores expostos a agentes biológicos.', true,
    'Anéis, pulseiras e relógios acumulam micro-organismos e atrapalham a higiene das mãos.', NR32),
  b.par('bio-18', 3, 'Classificação de Spaulding: associe o artigo ao processamento mínimo.', [
    ['Crítico', 'Esterilização'],
    ['Semicrítico', 'Desinfecção de alto nível'],
    ['Não crítico', 'Limpeza ou desinfecção de baixo nível'],
  ], 'Crítico penetra tecido estéril; semicrítico toca mucosa ou pele não íntegra; não crítico só toca pele íntegra.', 'Classificação de Spaulding; ANVISA, RDC nº 15/2012.'),
  b.tf('bio-19', 2, 'A caixa de perfurocortantes deve ser fechada e trocada ao atingir a linha de enchimento indicada.', true,
    'Encher além da linha aumenta o risco de acidentes ao descartar.', 'ANVISA, RDC nº 222/2018.'),
  b.tf('bio-20', 1, 'Profissionais de saúde devem ser vacinados contra hepatite B, com teste anti-HBs após o esquema.', true,
    'O anti-HBs confirma a resposta à vacina; a NR-32 garante a vacinação gratuita.', NR32),
];

const PE = 'Resolução COFEN nº 736/2024 (Processo de Enfermagem).';
const p = criar('processo-enfermagem');

export const PROCESSO_ENFERMAGEM: Questao[] = [
  p.ord('pe-01', 1, 'Coloque as etapas do Processo de Enfermagem na ordem.', ['Avaliação de Enfermagem', 'Diagnóstico de Enfermagem', 'Planejamento de Enfermagem', 'Implementação de Enfermagem', 'Evolução de Enfermagem'],
    'São 5 etapas inter-relacionadas, interdependentes, recorrentes e cíclicas.', PE),
  p.mc('pe-02', 1, 'Qual resolução regulamenta hoje o Processo de Enfermagem?', ['COFEN 736/2024', 'COFEN 358/2009', 'COFEN 564/2017', 'COFEN 661/2021'],
    'A 736/2024 revogou a 358/2009. A 564/2017 é o Código de Ética; a 661/2021 trata da classificação de risco.', PE),
  p.tf('pe-03', 2, 'A Resolução COFEN 736/2024 revogou a Resolução COFEN 358/2009.', true,
    'Com isso, a antiga etapa "Coleta de dados" passou a se chamar Avaliação de Enfermagem.', PE),
  p.mc('pe-04', 2, 'Em que etapa se coletam, de forma inicial e contínua, dados subjetivos e objetivos?', ['Avaliação de Enfermagem', 'Diagnóstico de Enfermagem', 'Planejamento de Enfermagem', 'Evolução de Enfermagem'],
    'A Avaliação reúne os dados que fundamentam o julgamento clínico.', PE),
  p.mc('pe-05', 2, 'Em que etapa se priorizam diagnósticos, definem-se resultados esperados e faz-se a prescrição de enfermagem?', ['Planejamento de Enfermagem', 'Implementação de Enfermagem', 'Avaliação de Enfermagem', 'Evolução de Enfermagem'],
    'O Planejamento termina com a terapêutica declarada na prescrição de enfermagem.', PE),
  p.mc('pe-06', 2, 'Em que etapa se avaliam os resultados alcançados e se revisa todo o processo?', ['Evolução de Enfermagem', 'Avaliação de Enfermagem', 'Implementação de Enfermagem', 'Diagnóstico de Enfermagem'],
    'A Evolução analisa os resultados e reinicia o ciclo.', PE),
  p.tf('pe-07', 1, 'Diagnóstico e prescrição de enfermagem são privativos do enfermeiro.', true,
    'Art. 6º da Resolução 736/2024, em linha com a Lei 7.498/1986.', PE),
  p.mc('pe-08', 2, 'Como técnicos e auxiliares participam do Processo de Enfermagem?', [
    'Com anotações, execução dos cuidados prescritos e checagem, sob supervisão do enfermeiro',
    'Elaborando os diagnósticos de enfermagem',
    'Fazendo a prescrição de enfermagem',
    'Não participam do processo',
  ], 'Art. 7º da Resolução 736/2024.', PE),
  p.tf('pe-09', 2, 'O Processo de Enfermagem deve ser registrado formalmente no prontuário, físico ou eletrônico.', true,
    'Art. 8º: o enfermeiro registra todas as etapas; a equipe faz anotações e checagem.', PE),
  p.tf('pe-10', 2, 'Na ausência do enfermeiro, o técnico de enfermagem pode elaborar o Diagnóstico de Enfermagem.', false,
    'Diagnóstico e prescrição de enfermagem são sempre privativos do enfermeiro.', PE),
  p.tf('pe-11', 3, 'A consulta de enfermagem deve ser organizada e registrada conforme as etapas do Processo de Enfermagem.', true,
    'Art. 5º da Resolução 736/2024.', PE),
];
