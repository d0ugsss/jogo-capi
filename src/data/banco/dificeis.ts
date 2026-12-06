import type { Questao } from '../../types';
import { criar } from './criar';

// Questões ★★★ para os temas que abrem cedo. Elas alimentam o Plantão Crítico desde o nível C.

const MANCHESTER = 'Grupo Brasileiro de Classificação de Risco, Sistema Manchester de Classificação de Risco (3ª ed.).';
const PORTO = 'Porto CC, Semiologia médica, 8ª ed. (2019).';
const AHA = 'AHA 2025, Diretrizes de RCP e atendimento cardiovascular de emergência.';
const ISMP = 'ISMP Brasil, boletins sobre abreviaturas perigosas e medicamentos com nomes semelhantes.';
const CALC = 'Cálculo de medicação: regra de três e soluções.';
const QUEDA = 'Ministério da Saúde/ANVISA, Protocolo de prevenção de quedas (2013).';
const OMS_SEG = 'OMS, Plano de ação global para a segurança do paciente 2021-2030.';
const FARMA = 'Brunton LL et al., Goodman & Gilman: as bases farmacológicas da terapêutica, 13ª ed.';
const POTTER = 'Potter PA, Perry AG, Fundamentos de enfermagem, 9ª ed.';
const BTS = 'British Thoracic Society, Diretriz de uso de oxigênio em adultos (2017).';
const K = 'UK Kidney Association, Tratamento da hipercalemia aguda em adultos (2020).';
const EASL = 'EASL, Diretriz de manejo da cirrose descompensada (2018).';
const SOBECC = 'SOBECC, Diretrizes de práticas em enfermagem cirúrgica e processamento de produtos para a saúde, 8ª ed.';
const OPAS = 'OPAS, Recomendações assistenciais para prevenção, diagnóstico e tratamento da hemorragia obstétrica (2018).';
const OMS_HPP = 'OMS, Recomendação sobre ácido tranexâmico na hemorragia pós-parto (2017).';
const PN = 'Ministério da Saúde, Caderno de Atenção Básica nº 32 (pré-natal de baixo risco).';
const VAC = 'Ministério da Saúde, Manual de normas e procedimentos para vacinação (2014).';
const ATLS = 'American College of Surgeons, ATLS: Suporte Avançado de Vida no Trauma, 10ª ed.';
const DIM = 'COFEN, Resolução nº 543/2017 (dimensionamento do pessoal de enfermagem).';

const tri = criar('triagem');
const sv = criar('sinais-vitais');
const adm = criar('adm-segura');
const cal = criar('calculo');
const sp = criar('seguranca-paciente');
const far = criar('farmacologia');
const pro = criar('procedimentos');
const cli = criar('clinica-medica');
const cc = criar('centro-cirurgico');
const mul = criar('saude-mulher');
const imu = criar('imunizacao');
const tra = criar('trauma-queimados');
const ge = criar('adm-enfermagem');

export const DIFICEIS: Questao[] = [
  tri.tri('tri-22', 3, 'Mulher de 40 anos torceu o tornozelo há 30 minutos. Dor 9 em 10, sem deformidade, mexe os dedos.', 'laranja',
    'Dor intensa (8 a 10) é discriminador de laranja, mesmo numa queixa que parece simples.', MANCHESTER),
  tri.tri('tri-23', 3, 'Homem de 67 anos com fraqueza no braço e na perna esquerdos, que começou há 1 hora. Consciente, sinais vitais estáveis.', 'laranja',
    'Déficit neurológico agudo é laranja: atendimento em até 10 minutos e acionamento do protocolo de AVC.', MANCHESTER),
  tri.tri('tri-24', 3, 'Diabético, consciente, suado e trêmulo. Glicemia capilar de 45 mg/dL.', 'laranja',
    'Hipoglicemia é discriminador de laranja. Trate logo após a classificação.', MANCHESTER),
  tri.tri('tri-25', 3, 'Adulto com vômitos repetidos desde ontem, sem sangue, sinais vitais normais, dor abdominal 3 em 10.', 'amarelo',
    'Vômitos persistentes levam a amarelo, mesmo com dor leve.', MANCHESTER),

  sv.mc('svx-1', 3, 'Queda da pressão sistólica maior que 10 mmHg na inspiração (pulso paradoxal) sugere:', ['Tamponamento cardíaco ou asma grave', 'Desidratação leve', 'Febre', 'Ansiedade'],
    'No tamponamento, o pulso paradoxal aparece junto com hipotensão, turgência jugular e abafamento de bulhas (tríade de Beck).', PORTO),
  sv.mc('svx-2', 3, 'FC de 42 bpm, PA 78/48 mmHg, paciente tonto, confuso e suado. Como agir?', [
    'Bradicardia instável: acionar a equipe, monitorar e preparar atropina e marca-passo',
    'Bradicardia de atleta: só observar',
    'Dar betabloqueador',
    'Liberar para casa com retorno',
  ], 'Bradicardia com hipotensão, confusão ou dor torácica é instável e precisa de tratamento imediato.', AHA),
  sv.mc('svx-3', 3, 'Dor torácica súbita e lancinante que irradia para o dorso, com PA 40 mmHg mais alta em um braço. Qual a suspeita?', ['Dissecção de aorta', 'Crise de ansiedade', 'Refluxo', 'Costocondrite'],
    'Medir a PA nos dois braços ajuda a levantar a suspeita. Não se faz trombolítico nem anticoagulante sem descartar dissecção.', PORTO),

  adm.mc('admx-1', 3, 'Prescrição: "Insulina regular 10U SC". Qual o risco dessa escrita?', [
    'O "U" pode ser lido como zero, e virar 100 unidades',
    'Nenhum: é a forma correta',
    'SC pode ser lido como sublingual, e só',
    'Insulina regular não pode ser subcutânea',
  ], 'Escreva "unidades" por extenso. Abreviaturas como U e UI estão entre as mais ligadas a erros graves.', ISMP),
  adm.mc('admx-2', 3, 'Prescrição de "morfina 5,0 mg". Qual o risco?', ['O zero depois da vírgula pode passar despercebido e virar 50 mg', 'Nenhum', 'A via não está clara', 'A dose é sempre em gramas'],
    'Não use zero depois da vírgula (5 mg). Já o zero antes da vírgula é obrigatório (0,5 mg, nunca ,5 mg).', ISMP),
  adm.mc('admx-3', 3, 'DOPamina e DOBUTamina têm nomes parecidos. Qual estratégia reduz a troca?', [
    'Letras maiúsculas destacadas nos rótulos e armazenamento separado',
    'Guardar lado a lado em ordem alfabética',
    'Usar só o nome comercial',
    'Confiar na memória da equipe',
  ], 'São os medicamentos com nomes ou embalagens semelhantes (LASA). A dupla checagem também ajuda.', ISMP),

  cal.calc('calx-1', 3, 'Penicilina cristalina 5.000.000 UI: com 8 mL de água destilada, o volume final é de 10 mL. Prescrição de 2.000.000 UI. Quantos mL aspirar?', 4, 'mL',
    'O pó ocupa 2 mL: 5.000.000 UI estão em 10 mL. 2.000.000 × 10 ÷ 5.000.000 = 4 mL.', CALC),
  { ...cal.calc('calx-2', 3, 'Você tem soro glicosado 5% de 500 mL e precisa transformá-lo em SG 10%, sem retirar nada. Quantos mL de glicose 50% acrescentar?', 62.5, 'mL',
    'Glicose no soro: 25 g. Com x mL de glicose 50%: (25 + 0,5x) ÷ (500 + x) = 0,10. Resolvendo: 0,4x = 25, x = 62,5 mL.', CALC, 0.5), mostrar: '62,5 mL' },

  sp.mc('spx-1', 3, 'Paciente em uso de anticoagulante cai da cama, bate a cabeça e diz que está bem. Qual a conduta?', [
    'Avaliar, comunicar o médico (pode precisar de tomografia), observar o nível de consciência e notificar a queda',
    'Colocar de volta na cama e não registrar, porque não houve dano',
    'Só aplicar gelo',
    'Esperar ele reclamar de dor de cabeça',
  ], 'Anticoagulado com trauma de crânio pode sangrar horas depois. Toda queda é notificada, com ou sem dano.', QUEDA),
  sp.mc('spx-2', 3, 'Na análise de um erro de medicação, qual a abordagem recomendada?', [
    'Investigar processos e sistemas, sem culpabilização automática de quem errou',
    'Punir quem errou para servir de exemplo',
    'Esconder o erro do paciente',
    'Não investigar se não houve dano',
  ], 'Cultura justa: a maioria dos erros vem de falhas no sistema. Imprudência e violação deliberada são tratadas de outra forma.', OMS_SEG),

  far.mc('farx-1', 3, 'Qual alteração de eletrólito aumenta o risco de intoxicação por digoxina?', ['Potássio baixo (hipocalemia)', 'Sódio alto', 'Cálcio baixo', 'Magnésio alto'],
    'Atenção ao paciente com digoxina e diurético de alça: a furosemida baixa o potássio.', FARMA),
  far.mc('farx-2', 3, 'Paciente em uso de enalapril tem tosse seca persistente. Qual a explicação mais provável?', ['Efeito adverso comum dos IECA, pelo acúmulo de bradicinina', 'Pneumonia', 'Alergia ao comprimido', 'Asma de início súbito'],
    'Se incomodar, o médico pode trocar por um bloqueador do receptor de angiotensina (BRA), como a losartana.', FARMA),
  far.mc('farx-3', 3, 'Qual o antídoto na intoxicação por paracetamol?', ['N-acetilcisteína', 'Naloxona', 'Flumazenil', 'Atropina'],
    'Funciona melhor quando iniciada nas primeiras 8 horas após a ingestão.', FARMA),

  pro.mc('prox-1', 3, 'Na sondagem vesical de demora masculina, até onde introduzir a sonda antes de insuflar o balão?', [
    'Até a bifurcação, depois que a urina começar a sair',
    'Só até a urina aparecer, e insuflar logo',
    'Metade do comprimento, sem esperar a urina',
    'Insuflar o balão na uretra para fixar melhor',
  ], 'Insuflar o balão na uretra causa dor, sangramento e lesão. Se não fluir urina, não insufle.', POTTER),
  pro.mc('prox-2', 2, 'O que fazer antes de puncionar a artéria radial para gasometria?', ['Teste de Allen', 'Garrote apertado por 5 minutos', 'Aplicar calor por 30 minutos', 'Nada'],
    'O teste de Allen avalia se a artéria ulnar garante a circulação da mão caso a radial seja lesada.', POTTER),

  cli.mc('clix-1', 3, 'Paciente com DPOC, retentor de CO2, recebe O2 a 10 L/min e fica sonolento. O que está acontecendo?', [
    'Hipercapnia por excesso de oxigênio: a meta de SpO2 é de 88 a 92%',
    'Melhora do quadro: ele está descansando',
    'Hipoglicemia, sem relação com o oxigênio',
    'Efeito normal do oxigênio em qualquer pessoa',
  ], 'Em quem tem risco de retenção de CO2, titule o oxigênio pela meta e comunique sonolência.', BTS),
  cli.mc('clix-2', 3, 'Hipercalemia grave com alterações no ECG. Qual medicamento protege o coração de imediato?', ['Gluconato de cálcio', 'Furosemida', 'Bicarbonato de sódio oral', 'Cloreto de potássio'],
    'O cálcio estabiliza a membrana cardíaca. Insulina com glicose e beta-agonista empurram o potássio para dentro da célula.', K),
  cli.mc('clix-3', 3, 'Após paracentese de grande volume (mais de 5 litros) em paciente com cirrose, o que costuma ser reposto?', ['Albumina', 'Concentrado de hemácias', 'Soro glicosado', 'Potássio'],
    'A albumina previne a disfunção circulatória pós-paracentese.', EASL),

  cc.mc('ccx-1', 3, 'Durante a anestesia, o paciente tem rigidez muscular, febre que sobe rápido e CO2 expirado em alta. Qual a suspeita e o antídoto?', [
    'Hipertermia maligna; dantroleno',
    'Reação alérgica; adrenalina',
    'Hipotermia; aquecimento',
    'Sepse; antibiótico',
  ], 'Pode ser desencadeada por anestésicos inalatórios e succinilcolina. Todo centro cirúrgico deve ter dantroleno disponível.', SOBECC),
  cc.mc('ccx-2', 3, 'Onde fixar a placa dispersiva (neutra) do bisturi elétrico?', [
    'Em área muscular e bem vascularizada, perto do sítio cirúrgico, longe de proeminências ósseas e próteses metálicas',
    'Sobre uma proeminência óssea',
    'Em pele molhada, para conduzir melhor',
    'Em qualquer lugar, longe da cirurgia',
  ], 'Placa mal posicionada concentra a corrente e causa queimadura.', SOBECC),

  mul.mc('mulx-1', 3, 'Na hemorragia pós-parto, em quanto tempo após o parto o ácido tranexâmico deve ser feito?', ['Até 3 horas', 'Até 24 horas', 'Só depois de 6 horas', 'Em qualquer momento'],
    'Depois de 3 horas, não há benefício. Ele complementa os uterotônicos, como a ocitocina.', OMS_HPP),
  { ...mul.calc('mulx-2', 3, 'Puérpera com sangramento: FC 120 bpm e PA sistólica de 90 mmHg. Qual o índice de choque (FC ÷ PAS)?', 1.33, '',
    '120 ÷ 90 ≈ 1,33. Índice de choque de 0,9 ou mais já indica perda importante de sangue.', OPAS, 0.02), mostrar: '≈ 1,33' },
  mul.mc('mulx-3', 3, 'Mãe Rh negativo, com Coombs indireto negativo, tem bebê Rh positivo. Quando fazer a imunoglobulina anti-D?', ['Até 72 horas após o parto', 'Só na próxima gestação', 'Depois de 30 dias', 'Não é necessária'],
    'Previne a sensibilização materna e a doença hemolítica em gestações futuras.', PN),

  imu.mc('imux-1', 3, 'Duas vacinas injetáveis de vírus vivo não foram aplicadas no mesmo dia. Qual o intervalo mínimo entre elas?', ['30 dias', '7 dias', '15 dias', '6 meses'],
    'Esse intervalo evita interferência na resposta imune entre as vacinas vivas.', VAC),

  tra.mc('trax-1', 3, 'Vítima de trauma torácico com dispneia intensa, desvio da traqueia, turgência jugular, murmúrio abolido de um lado e hipotensão. Qual a suspeita?', [
    'Pneumotórax hipertensivo',
    'Contusão de parede, sem gravidade',
    'Crise de ansiedade',
    'Fratura de clavícula isolada',
  ], 'É diagnóstico clínico: a descompressão é imediata, sem esperar raio X.', ATLS),
  tra.mc('trax-2', 3, 'No choque hemorrágico classe III, qual a perda de sangue estimada?', ['30 a 40% da volemia', 'Até 15%', '15 a 30%', 'Mais de 60%'],
    'Na classe III já há hipotensão, taquicardia importante e confusão. Geralmente precisa de hemocomponentes.', ATLS),

  ge.mc('gex-1', 3, 'Pela Resolução COFEN 543/2017, quantas horas de enfermagem por paciente em cuidado intensivo, em 24 horas?', ['18 horas', '4 horas', '6 horas', '10 horas'],
    'Mínimos: 4 h; intermediários: 6 h; alta dependência e semi-intensivos: 10 h; intensivos: 18 h.', DIM),
  ge.mc('gex-2', 3, 'No cuidado intensivo, qual a proporção mínima de enfermeiros na equipe de enfermagem (COFEN 543/2017)?', ['52%', '33%', '25%', '100%'],
    'O restante é de técnicos de enfermagem. A proporção muda conforme o grau de dependência dos pacientes.', DIM),
];
