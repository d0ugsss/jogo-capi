import type { CasoClinico } from '../../types';
import { criar } from './criar';

const VM = 'ATS/ESICM/SCCM, Diretriz de ventilação mecânica na SDRA (2017); ARDS Network.';
const SSC = 'Surviving Sepsis Campaign, diretrizes internacionais 2026 (Critical Care Medicine).';
const TCE = 'Brain Trauma Foundation, Diretrizes para o manejo do TCE grave, 4ª ed. (2016).';
const ME = 'CFM, Resolução nº 2.173/2017; Lei nº 9.434/1997 (transplantes).';
const AVC = 'AHA/ASA, Diretriz para o manejo inicial do AVC isquêmico agudo (2019); Ministério da Saúde, Linha de cuidado do AVC no adulto.';
const SCA = 'ACC/AHA 2025, Diretriz de síndromes coronarianas agudas; SBC, Diretrizes de infarto agudo do miocárdio.';
const HEMOVIG = 'ANVISA, Marco conceitual e operacional de hemovigilância: guia para a hemovigilância no Brasil (2015).';
const DELIRIUM = 'Inouye SK et al., Confusion Assessment Method (CAM); Hospital Elder Life Program.';
const QUEDA = 'Ministério da Saúde/ANVISA, Protocolo de prevenção de quedas (2013).';
const TB = 'Ministério da Saúde, Manual de recomendações para o controle da tuberculose no Brasil, 2ª ed. (2019).';
const GAR = 'Ministério da Saúde, Manual de gestação de alto risco (2022).';
const DIARREIA = 'Ministério da Saúde, Manejo do paciente com diarreia (Planos A, B e C).';

const uti = criar('casos-uti');
const ps = criar('casos-ps');
const enf = criar('casos-enfermaria');
const aps = criar('casos-aps');
const mat = criar('casos-maternidade');
const ped = criar('casos-pediatria');

export const CASOS_2: CasoClinico[] = [
  {
    id: 'antonio', tema: 'casos-uti', titulo: 'Sr. Antônio',
    contexto: 'Sr. Antônio, 58 anos, 1,75 m e 92 kg, está intubado na UTI por pneumonia grave que evoluiu para SDRA. SpO2 de 88% com FiO2 de 70%.',
    etapas: [
      uti.mc('ant-1', 2, 'Por qual peso se calcula o volume corrente dele?', ['Peso predito, pela altura e sexo', 'Peso real, de 92 kg', 'Peso de quando era jovem', 'Não depende do peso'],
        'O tamanho do pulmão acompanha a altura, não o peso. Por isso se usa o peso predito.', VM),
      { ...uti.calc('ant-2', 3, 'Peso predito de homem = 50 + 0,91 × (altura em cm − 152,4). Qual o peso predito do Sr. Antônio?', 70.57, 'kg',
        '50 + 0,91 × 22,6 = 70,6 kg.', VM, 0.3), mostrar: '≈ 70,6 kg' },
      { ...uti.calc('ant-3', 3, 'Com 6 mL/kg de peso predito (70,6 kg), qual o volume corrente?', 423, 'mL',
        '6 × 70,6 ≈ 423 mL. Com o peso real (92 kg), daria 552 mL: volume que lesa o pulmão.', VM, 5), mostrar: '≈ 423 mL' },
      uti.mc('ant-4', 2, 'A equipe decide pronar. Por quanto tempo por dia ele deve ficar em prona?', ['Mais de 12 horas', '1 hora', '3 horas', '30 minutos'],
        'Sessões longas melhoram a oxigenação. Proteja olhos, rosto, tórax e joelhos.', VM),
      uti.mc('ant-5', 3, 'Logo após virar, a SpO2 cai e o volume expirado diminui muito. O que verificar primeiro?', [
        'Tubo: deslocamento, dobra ou obstrução por secreção',
        'A glicemia capilar',
        'O balanço hídrico',
        'A temperatura',
      ], 'Na piora súbita do intubado, pense no "DOPE": Deslocamento, Obstrução, Pneumotórax e Equipamento.', VM),
    ],
  },
  {
    id: 'lucia', tema: 'casos-uti', titulo: 'Dona Lúcia',
    contexto: 'Dona Lúcia, 66 anos, 60 kg, chegou à UTI com choque séptico de foco urinário. Já recebeu antibiótico e 1.800 mL de cristaloide. PAM de 58 mmHg e lactato de 4,5 mmol/L.',
    etapas: [
      uti.mc('luc-1', 2, 'A hipotensão persiste após o volume. Qual a conduta esperada?', ['Iniciar norepinefrina', 'Mais 5 litros de soro', 'Dopamina como primeira escolha', 'Esperar o lactato normalizar'],
        'Choque séptico com hipotensão após volume pede vasopressor. A norepinefrina é a primeira escolha.', SSC),
      uti.mc('luc-2', 1, 'Qual a meta inicial de PAM?', ['65 mmHg', '45 mmHg', '100 mmHg', '120 mmHg'],
        'Ajuste a vazão da bomba conforme a meta prescrita e registre a PAM com frequência.', SSC),
      { ...uti.calc('luc-3', 3, 'Norepinefrina 16 mcg/mL. Prescrição: 0,1 mcg/kg/min para Dona Lúcia (60 kg). Qual a vazão na bomba?', 22.5, 'mL/h',
        '0,1 × 60 = 6 mcg/min; × 60 = 360 mcg/h; ÷ 16 = 22,5 mL/h.', 'Cálculo de drogas vasoativas: mL/h = mcg/kg/min × peso × 60 ÷ concentração.', 0.1), mostrar: '22,5 mL/h' },
      uti.tf('luc-4', 2, 'A norepinefrina pode ser iniciada em veia periférica calibrosa, vigiando o local, enquanto se providencia o acesso central.', true,
        'Atrasar o vasopressor esperando o acesso central piora o desfecho. Observe sinais de extravasamento.', SSC),
      uti.mc('luc-5', 3, 'Depois de 2 horas, o lactato caiu de 4,5 para 2,8 mmol/L. Como interpretar?', [
        'Melhora da perfusão: a reanimação está funcionando',
        'Piora do choque',
        'O exame não tem valor',
        'Indica suspender o antibiótico',
      ], 'A queda do lactato é um dos sinais de resposta à reanimação, junto com diurese, enchimento capilar e consciência.', SSC),
    ],
  },
  {
    id: 'raimundo', tema: 'casos-uti', titulo: 'Seu Raimundo',
    contexto: 'Seu Raimundo, 40 anos, motociclista, está na UTI após TCE grave. Abre os olhos só à dor, emite sons incompreensíveis e faz extensão anormal dos braços ao estímulo doloroso.',
    etapas: [
      uti.calc('rai-1', 2, 'Qual a nota dele na Escala de Coma de Glasgow (sem a resposta pupilar)?', 6, 'pontos',
        'Abertura ocular à dor = 2; sons incompreensíveis = 2; extensão anormal = 2. Total: 6.', 'Escala de Coma de Glasgow (Teasdale e Jennett; atualização de 2014).'),
      uti.mc('rai-2', 2, 'Com essa nota, o que se espera para a via aérea?', ['Intubação para proteger a via aérea', 'Cateter nasal apenas', 'Dieta oral liberada', 'Nenhuma conduta'],
        'Glasgow de 8 ou menos indica via aérea definitiva.', TCE),
      uti.mc('rai-3', 2, 'Qual posição ajuda no controle da pressão intracraniana?', ['Cabeceira a 30 graus, com a cabeça alinhada', 'Trendelemburg', 'Cabeceira a 0 grau, com a cabeça virada', 'Decúbito ventral'],
        'A cabeça alinhada facilita a drenagem venosa. Evite também colar cervical apertado.', TCE),
      uti.tf('rai-4', 3, 'Febre deve ser evitada no TCE grave, porque aumenta o consumo de oxigênio do cérebro.', true,
        'Também se evitam hipóxia, hipotensão e hipoglicemia, que agravam a lesão cerebral.', TCE),
      uti.mc('rai-5', 3, 'Dias depois, ele está sem sedação, com pupilas fixas e sem reflexos de tronco. Qual o dever da equipe?', [
        'Notificar a suspeita de morte encefálica à Central de Transplantes e iniciar o protocolo',
        'Aguardar a família perguntar',
        'Desligar o ventilador',
        'Não registrar até ter certeza',
      ], 'A notificação é obrigatória, independentemente de doação. O diagnóstico segue a Resolução CFM 2.173/2017.', ME),
    ],
  },
  {
    id: 'maria', tema: 'casos-ps', titulo: 'Dona Maria',
    contexto: 'Dona Maria, 68 anos, 70 kg, chega às 10h com a boca torta e fraqueza no braço direito. A filha conta que às 8h30 ela estava bem. PA 198/112 mmHg.',
    etapas: [
      ps.mc('mar-1', 1, 'Qual a principal hipótese?', ['AVC: acionar o protocolo de AVC', 'Crise de ansiedade', 'Hipotensão postural', 'Labirintite'],
        'Déficit neurológico súbito é AVC até prova em contrário. Ela está dentro da janela de tempo.', AVC),
      ps.mc('mar-2', 2, 'O que medir imediatamente, porque pode imitar um AVC?', ['Glicemia capilar', 'Colesterol', 'Ureia', 'TSH'],
        'Hipoglicemia causa déficit focal e é corrigida na hora.', AVC),
      ps.mc('mar-3', 2, 'A tomografia não mostra sangramento e ela é candidata à trombólise. O que fazer com a PA de 198/112 mmHg?', [
        'Reduzir para menos de 185/110 mmHg antes do trombolítico, conforme prescrição',
        'Fazer o trombolítico assim mesmo',
        'Baixar rápido para 120/80 mmHg',
        'Desistir da trombólise',
      ], 'PA acima de 185/110 aumenta o risco de sangramento. Depois da trombólise, a meta é abaixo de 180/105 por 24 horas.', AVC),
      ps.calc('mar-4', 3, 'Alteplase 0,9 mg/kg (máximo 90 mg). Qual a dose total para Dona Maria (70 kg)?', 63, 'mg',
        '0,9 × 70 = 63 mg.', AVC),
      { ...ps.calc('mar-5', 3, '10% da dose vai em bolus em 1 minuto. Quantos mg no bolus?', 6.3, 'mg',
        '10% de 63 mg = 6,3 mg em bolus; os 56,7 mg restantes correm em 60 minutos.', AVC, 0.05), mostrar: '6,3 mg' },
      ps.tf('mar-6', 2, 'Depois da trombólise, ela pode tomar água sem avaliação, se pedir.', false,
        'Jejum até a triagem de deglutição, para evitar broncoaspiração.', AVC),
    ],
  },
  {
    id: 'carlos', tema: 'casos-ps', titulo: 'Sr. Carlos',
    contexto: 'Sr. Carlos, 55 anos, hipertenso e fumante, chega com dor no peito em aperto há 40 minutos, que irradia para o braço esquerdo, com sudorese. SpO2 de 96%.',
    etapas: [
      ps.mc('car-1', 1, 'Qual o primeiro exame, e em quanto tempo?', ['ECG em até 10 minutos', 'Raio X de tórax em 1 hora', 'Troponina, esperando o resultado antes do ECG', 'Tomografia de tórax'],
        'O ECG define se é infarto com supra de ST, que precisa de reperfusão urgente.', SCA),
      ps.tf('car-2', 2, 'Com SpO2 de 96%, ele precisa de oxigênio de rotina.', false,
        'Oxigênio só se SpO2 abaixo de 90% ou desconforto respiratório.', SCA),
      ps.mc('car-3', 2, 'Qual dose de AAS se espera no atendimento inicial, sem contraindicação?', ['162 a 325 mg, mastigado', '1 g endovenoso', '50 mg engolido', 'Só no dia seguinte'],
        'Mastigar acelera a absorção.', SCA),
      ps.mc('car-4', 2, 'O ECG mostra supra de ST. Qual a meta para a angioplastia primária?', ['Porta-balão em até 90 minutos', 'Em até 24 horas', 'Quando a troponina normalizar', 'No dia seguinte'],
        'Tempo é músculo: quanto antes a artéria abre, menor o infarto.', SCA),
      ps.mc('car-5', 3, 'Ele conta que usou tadalafila ontem. Qual medicamento evitar?', ['Nitrato', 'AAS', 'Antiagregante prescrito', 'Analgésico simples'],
        'Nitrato até 48 horas após tadalafila pode causar hipotensão grave.', SCA),
    ],
  },
  {
    id: 'helena', tema: 'casos-enfermaria', titulo: 'Dona Helena',
    contexto: 'Dona Helena, 70 anos, recebe concentrado de hemácias por anemia. Vinte minutos após o início, tem calafrios e temperatura de 38,5 °C (antes, 36,8 °C). PA estável, sem dor e sem falta de ar.',
    etapas: [
      enf.mc('hel-1', 1, 'Qual a primeira conduta?', ['Interromper a transfusão', 'Acelerar para terminar logo', 'Dar antitérmico e continuar', 'Trocar o equipo e continuar'],
        'Qualquer suspeita de reação transfusional: parar primeiro.', HEMOVIG),
      enf.mc('hel-2', 2, 'O que fazer com o acesso venoso?', ['Manter com soro fisiológico 0,9%', 'Retirar o acesso', 'Manter com soro glicosado 5%', 'Deixar a bolsa conectada, só fechada'],
        'O acesso pode ser necessário para tratar a reação. Use equipo novo com SF 0,9%.', HEMOVIG),
      enf.mc('hel-3', 2, 'O que conferir logo em seguida?', ['A identificação da bolsa com a paciente e a prescrição', 'A dieta do dia', 'O peso', 'A glicemia'],
        'Erro de identificação é a principal causa da reação hemolítica, a mais grave.', HEMOVIG),
      enf.tf('hel-4', 2, 'Como a transfusão foi suspensa, a bolsa e o equipo podem ir para o lixo.', false,
        'Envie a bolsa com o equipo e as amostras para a agência transfusional e notifique a reação.', HEMOVIG),
      enf.mc('hel-5', 3, 'Só há febre e calafrios, sem dor lombar, hipotensão ou urina escura. Qual a reação mais provável?', ['Febril não hemolítica', 'Hemolítica aguda', 'TRALI', 'Anafilática'],
        'É a mais comum, mas o diagnóstico só é fechado depois de excluir hemólise e contaminação bacteriana.', HEMOVIG),
    ],
  },
  {
    id: 'geraldo', tema: 'casos-enfermaria', titulo: 'Sr. Geraldo',
    contexto: 'Sr. Geraldo, 84 anos, está no 2º dia de pós-operatório de fratura de fêmur. À noite ficou agitado, tenta sair da cama, não sabe onde está e alterna com momentos de sonolência. De manhã estava orientado.',
    etapas: [
      enf.mc('ger-1', 2, 'Qual a hipótese principal?', ['Delirium', 'Demência avançada', 'Esquizofrenia', 'Comportamento normal da idade'],
        'Início agudo e flutuação ao longo do dia são típicos do delirium.', DELIRIUM),
      enf.mc('ger-2', 2, 'O que pode ter contribuído?', ['Dor, infecção, retenção urinária e medicamentos sedativos', 'Visita da família', 'Ter os óculos por perto', 'Dormir bem à noite'],
        'Procure a causa: o delirium é um sinal de que algo não vai bem.', DELIRIUM),
      enf.mc('ger-3', 2, 'Qual a primeira linha de cuidado?', [
        'Reorientar, família presente, óculos e aparelho auditivo, sono e controle da dor',
        'Contenção mecânica para todos',
        'Benzodiazepínico de rotina',
        'Luz acesa a noite toda',
      ], 'Medidas não farmacológicas são a base. Benzodiazepínico pode piorar o delirium.', DELIRIUM),
      enf.tf('ger-4', 1, 'Cama baixa e travada, campainha ao alcance e ajuda para ir ao banheiro fazem parte da prevenção de quedas para ele.', true,
        'Idade, delirium e pós-operatório de fêmur colocam o Sr. Geraldo em alto risco de queda.', QUEDA),
      enf.tf('ger-5', 3, 'Delirium no idoso internado está associado a mais tempo de internação e maior mortalidade.', true,
        'Por isso o rastreio diário com o CAM e a comunicação rápida à equipe.', DELIRIUM),
    ],
  },
  {
    id: 'ze', tema: 'casos-aps', titulo: 'Seu Zé',
    contexto: 'Seu Zé, 52 anos, procura a UBS com tosse há 4 semanas, febre baixa no fim do dia, suor noturno e perda de peso.',
    etapas: [
      aps.mc('ze-1', 1, 'Como classificá-lo?', ['Sintomático respiratório: investigar tuberculose', 'Resfriado comum', 'Alergia respiratória', 'Ansiedade'],
        'Tosse por 3 semanas ou mais já indica investigação.', TB),
      aps.mc('ze-2', 2, 'Qual exame é a primeira escolha para o diagnóstico, onde disponível?', ['Teste rápido molecular (TRM-TB) no escarro', 'Hemograma', 'Raio X de mão', 'Prova do laço'],
        'O TRM-TB detecta o bacilo e a resistência à rifampicina em cerca de 2 horas.', TB),
      aps.mc('ze-3', 2, 'Como orientar a coleta do escarro?', [
        'De manhã, ao acordar, em local aberto e ventilado, depois de enxaguar a boca só com água',
        'Juntar saliva depois de escovar com creme dental',
        'Depois do almoço',
        'Dentro do consultório fechado',
      ], 'Escarro vem do pulmão, com tosse profunda. Saliva não serve.', TB),
      aps.tf('ze-4', 2, 'Confirmado o diagnóstico, as pessoas que moram com ele devem ser avaliadas.', true,
        'Os contatos podem ter tuberculose ativa ou infecção latente, que também tem tratamento.', TB),
      aps.mc('ze-5', 2, 'Qual estratégia ajuda a garantir a adesão ao tratamento?', ['Tratamento diretamente observado (TDO)', 'Entregar os 6 meses de remédio de uma vez', 'Tratar só enquanto tiver tosse', 'Suspender ao ganhar peso'],
        'O abandono gera resistência. O tratamento dura pelo menos 6 meses, mesmo com melhora.', TB),
    ],
  },
  {
    id: 'julia', tema: 'casos-maternidade', titulo: 'Júlia',
    contexto: 'Júlia, 26 anos, com 34 semanas de gestação, chega com dor de cabeça forte e visão turva. PA 168/112 mmHg e proteinúria positiva.',
    etapas: [
      mat.mc('jul-1', 2, 'Qual a hipótese?', ['Pré-eclâmpsia com sinais de gravidade', 'Enxaqueca simples', 'Gestação normal', 'Ansiedade'],
        'Cefaleia e alterações visuais são sinais de gravidade, assim como PA a partir de 160/110 mmHg.', GAR),
      mat.mc('jul-2', 2, 'Qual medicamento previne a eclâmpsia (convulsão)?', ['Sulfato de magnésio', 'Diazepam', 'Fenitoína', 'Ocitocina'],
        'O sulfato de magnésio é a droga de escolha para prevenir e tratar a eclâmpsia.', GAR),
      mat.calc('jul-3', 3, 'Dose de ataque de 4 g. O sulfato de magnésio 50% tem 0,5 g por mL. Quantos mL aspirar?', 8, 'mL',
        '4 g ÷ 0,5 g/mL = 8 mL, diluídos e infundidos lentamente, conforme o protocolo.', GAR),
      mat.mc('jul-4', 3, 'Quais sinais indicam intoxicação por magnésio?', [
        'Reflexo patelar abolido, FR abaixo de 16 irpm e diurese abaixo de 25 mL/h',
        'Reflexos presentes e FR de 20 irpm',
        'Diurese de 100 mL/h',
        'PA de 140/90 mmHg',
      ], 'Antes de cada dose de manutenção, cheque reflexo patelar, respiração e diurese.', GAR),
      mat.mc('jul-5', 3, 'Qual o antídoto do sulfato de magnésio?', ['Gluconato de cálcio 10%', 'Naloxona', 'Flumazenil', 'Vitamina K'],
        'Deixe o gluconato de cálcio separado à beira do leito enquanto o magnésio estiver correndo.', GAR),
    ],
  },
  {
    id: 'pedrinho', tema: 'casos-pediatria', titulo: 'Pedrinho',
    contexto: 'Pedrinho, 1 ano e meio, 10 kg, tem diarreia há 2 dias. Está irritado, com sede, olhos fundos, e o sinal da prega desaparece lentamente. Aceita beber.',
    etapas: [
      ped.mc('ped2-1', 2, 'Como classificar a hidratação dele?', ['Com desidratação: Plano B', 'Sem desidratação: Plano A', 'Desidratação grave: Plano C', 'Não precisa classificar'],
        'Irritação, sede, olhos fundos e prega lenta: desidratação, com criança que consegue beber.', DIARREIA),
      ped.calc('ped2-2', 2, 'Plano B: 50 a 100 mL/kg de soro oral em 4 a 6 horas. Qual o volume MÁXIMO para ele?', 1000, 'mL',
        '100 mL × 10 kg = 1.000 mL (o mínimo seria 500 mL).', DIARREIA),
      ped.tf('ped2-3', 2, 'Durante o Plano B, a criança fica na unidade de saúde e é reavaliada até estar hidratada.', true,
        'Depois de hidratada, segue para o Plano A em casa.', DIARREIA),
      ped.mc('ped2-4', 3, 'Durante a reidratação, ele fica letárgico e não consegue beber. O que fazer?', ['Passar para o Plano C: hidratação venosa', 'Continuar o soro oral em casa', 'Oferecer refrigerante', 'Suspender todos os líquidos'],
        'Letargia e incapacidade de beber são sinais de gravidade.', DIARREIA),
      ped.mc('ped2-5', 2, 'Hidratado, que orientação dar à família?', [
        'Manter a alimentação e o leite materno, oferecer mais líquidos e voltar se piorar',
        'Suspender a comida por 24 horas',
        'Dar antidiarreico',
        'Oferecer só água',
      ], 'O zinco por 10 a 14 dias também faz parte do Plano A, conforme o Ministério da Saúde.', DIARREIA),
    ],
  },
];
