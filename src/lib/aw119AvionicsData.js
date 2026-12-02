// Estrutura de conteúdo do módulo Aviônicos — AW119
// Fontes: Garmin G1000H Pilot's Guide (190-01514-00 Rev A) e
// Genesys IDU-680 EFIS 8.0K Rotorcraft (64-000098-080K Rev A)
// Estrutura de capítulos e aulas derivada do sumário dos manuais.
// Conteúdo técnico de cada aula deve ser produzido a partir do documento original.

export const AW119_AVIONICS_SECTIONS = [
  {
    id: "genesys_idu680",
    name: "Genesys EFIS IDU-680",
    shortName: "IDU-680",
    description: "Sistema EFIS Genesys IDU-680 — Software 8.0K (Rotorcraft)",
    sourceDoc: "64-000098-080K Rev A · dez/2019",
    icon: "Monitor",
    accent: "sky",
    chapters: [
      {
        id: "idu680_01", order: 1, title: "Introdução ao IDU-680",
        lessons: [
          { id: "idu680_01_01", order: 1, title: "Filosofia pilot-centered e redução de carga de trabalho", objectives: ["Explicar o conceito pilot-centered e como ele reduz carga de trabalho", "Identificar o que o IDU deixa de exibir para evitar confusão"] },
          { id: "idu680_01_02", order: 2, title: "Layout do bezel: botões L1–L8 e R1–R8", objectives: ["Localizar os 16 botões periféricos L1–L8 e R1–R8", "Relacionar cada botão à sua função de menu"] },
          { id: "idu680_01_03", order: 3, title: "Os quatro encoders e o controle de brilho", objectives: ["Diferenciar as funções dos quatro encoders", "Ajustar brilho da tela e dos botões pelo encoder 1"] },
          { id: "idu680_01_04", order: 4, title: "Porta USB e modo de manutenção em solo", objectives: ["Localizar a porta USB sob o indicador de derrapagem", "Descrever quando o modo de manutenção em solo é ativado"] },
          { id: "idu680_01_05", order: 5, title: "Como usar este guia e o RFMS", objectives: ["Explicar a relação entre este guia e o RFMS", "Identificar onde consultar limitações operacionais"] },
        ],
      },
      {
        id: "idu680_02", order: 2, title: "Visão Geral do Sistema",
        lessons: [
          { id: "idu680_02_01", order: 1, title: "Arquitetura e redundância entre IDUs", objectives: ["Descrever a comunicação entre IDUs por sync e crosslink", "Explicar por que apenas uma IDU transmite por vez"] },
          { id: "idu680_02_02", order: 2, title: "Inicialização em solo: BIT, CRC e contagem de 2 minutos", objectives: ["Descrever a sequência de BIT e a verificação de CRC", "Interpretar a contagem de dois minutos antes das telas"] },
          { id: "idu680_02_03", order: 3, title: "Inicialização em voo: QUICK START", objectives: ["Diferenciar a inicialização em voo da inicialização em solo", "Explicar o uso do resultado do BIT anterior"] },
          { id: "idu680_02_04", order: 4, title: "Modos Normal e Essential", objectives: ["Distinguir o layout dos modos Normal e Essential", "Alternar entre os modos pelo botão R5"] },
          { id: "idu680_02_05", order: 5, title: "Monitores de fonte de dados e miscompare", objectives: ["Listar os sensores monitorados continuamente", "Interpretar um alerta de miscompare"] },
          { id: "idu680_02_06", order: 6, title: "Convenções de cor e sistema de alertas", objectives: ["Relacionar cada cor a um significado operacional", "Priorizar alertas por criticidade e ordem de surgimento"] },
        ],
      },
      {
        id: "idu680_03", order: 3, title: "Simbologia das Telas",
        lessons: [
          { id: "idu680_03_01", order: 1, title: "PFD: layout Basic-T e elementos principais", objectives: ["Identificar os elementos do layout Basic-T", "Localizar velocidade, altitude, atitude e heading na tela"] },
          { id: "idu680_03_02", order: 2, title: "Fitas de velocidade e altitude, bugs e trend vectors", objectives: ["Interpretar as fitas de velocidade e altitude", "Ajustar bugs de velocidade, altitude e VSI"] },
          { id: "idu680_03_03", order: 3, title: "HSI, CDI e VDI", objectives: ["Diferenciar HSI, CDI e VDI", "Interpretar o desvio lateral e o desvio vertical"] },
          { id: "idu680_03_04", order: 4, title: "Flight Path Marker e Hover Vector", objectives: ["Explicar o que o Flight Path Marker representa", "Usar o Hover Vector em baixa velocidade"] },
          { id: "idu680_03_05", order: 5, title: "Skyway (Highway in the Sky)", objectives: ["Descrever a função dos boxes de skyway", "Interpretar as cores dos boxes conforme a fonte de navegação"] },
          { id: "idu680_03_06", order: 6, title: "Mapa móvel, modos de orientação e pan", objectives: ["Alternar entre orientação North-up e Heading-up", "Usar pan e ajuste de escala do mapa"] },
          { id: "idu680_03_07", order: 7, title: "NAV LOG e página Hover", objectives: ["Ler as colunas do NAV LOG", "Escolher a escala adequada na página Hover"] },
          { id: "idu680_03_08", order: 8, title: "Modo de atitude incomum (unusual attitude)", objectives: ["Reconhecer quando o modo é ativado", "Saber quais informações permanecem na tela"] },
        ],
      },
      {
        id: "idu680_04", order: 4, title: "Modos Reversionários",
        lessons: [
          { id: "idu680_04_01", order: 1, title: "Os oito modos de falha (0 a 7)", objectives: ["Listar os oito modos reversionários", "Relacionar cada modo à combinação de falhas"] },
          { id: "idu680_04_02", order: 2, title: "Tabela de status do PFD por modo", objectives: ["Consultar a tabela de status do PFD", "Identificar as funções perdidas em cada modo"] },
          { id: "idu680_04_03", order: 3, title: "Tabela de status do ND por modo", objectives: ["Consultar a tabela de status do ND", "Reconhecer dados apresentados por dead reckoning"] },
          { id: "idu680_04_04", order: 4, title: "Falha de GPS: LOI, LON, DR e VLON", objectives: ["Diferenciar LOI, LON, DR e VLON", "Explicar o que acontece na aproximação final"] },
          { id: "idu680_04_05", order: 5, title: "Falhas de ADC, AHRS, OAT e heading", objectives: ["Descrever o efeito de cada falha na tela", "Reconhecer os anúncios de falha correspondentes"] },
        ],
      },
      {
        id: "idu680_05", order: 5, title: "Funções de Menu e Procedimentos",
        lessons: [
          { id: "idu680_05_01", order: 1, title: "Filosofia de menu: EXIT, BACK e tiles", objectives: ["Usar EXIT para voltar ao topo e BACK para um nível", "Interpretar triângulos cheios e vazios dos tiles"] },
          { id: "idu680_05_02", order: 2, title: "Menu FPL: criar, editar, ativar, reverter e excluir plano", objectives: ["Criar, editar e ativar um plano de voo", "Reverter e excluir planos salvos"] },
          { id: "idu680_05_03", order: 3, title: "Menu ACTV: plano ativo, VNAV, HOLD, DELETE", objectives: ["Inserir, excluir e reposicionar waypoints", "Programar VNAV e padrão de espera"] },
          { id: "idu680_05_04", order: 4, title: "Menu INFO e OBS", objectives: ["Consultar informações de um waypoint", "Alternar OBS entre automático e manual"] },
          { id: "idu680_05_05", order: 5, title: "Menus HDG, ASEL e BUGS", objectives: ["Ajustar heading bug e altitude alvo", "Configurar mínimos, VNAV CDA e IAS/VSI bug"] },
          { id: "idu680_05_06", order: 6, title: "Menu NRST e Direct", objectives: ["Buscar waypoints por proximidade", "Executar um Direct-To"] },
          { id: "idu680_05_07", order: 7, title: "Menus Time, BARO e FAULTS", objectives: ["Ajustar QNH, QFE e altitude de transição", "Diagnosticar falhas pela página FAULTS"] },
          { id: "idu680_05_08", order: 8, title: "Menus SET FUEL, PAGE e DCLTR", objectives: ["Ajustar quantidade de combustível do totalizador", "Selecionar páginas e aplicar declutter"] },
          { id: "idu680_05_09", order: 9, title: "Sincronização de menu entre telas", objectives: ["Diferenciar dados sincronizados entre telas", "Saber o que permanece independente por tela"] },
        ],
      },
      {
        id: "idu680_06", order: 6, title: "Tutorial de Início Rápido",
        lessons: [
          { id: "idu680_06_01", order: 1, title: "Power-up e ajuste de baro", objectives: ["Executar a sequência de energização", "Ajustar o altímetro corretamente"] },
          { id: "idu680_06_02", order: 2, title: "Criação de waypoint e ativação de plano", objectives: ["Criar um waypoint e ativar um plano", "Verificar a rota ativa no mapa"] },
          { id: "idu680_06_03", order: 3, title: "Modo Essential e reversão entre PFD e MFD", objectives: ["Alternar PFD e MFD no modo Essential", "Reconhecer a reversão automática"] },
          { id: "idu680_06_04", order: 4, title: "XFILL SYNC e sincronização piloto/copiloto", objectives: ["Sincronizar os lados piloto e copiloto", "Reconhecer quando o crossfill está inibido"] },
        ],
      },
      {
        id: "idu680_07", order: 7, title: "Procedimentos IFR",
        lessons: [
          { id: "idu680_07_01", order: 1, title: "Plano ativo e NAV LOG", objectives: ["Interpretar o plano ativo e o NAV LOG", "Identificar waypoint ativo e suprimido"] },
          { id: "idu680_07_02", order: 2, title: "Sequenciamento de waypoints e fly-over vs fly-by", objectives: ["Diferenciar fly-over de fly-by", "Explicar quando o sequenciamento é suspenso"] },
          { id: "idu680_07_03", order: 3, title: "Direct-To e descontinuidades", objectives: ["Executar Direct-To dentro e fora do plano", "Reconhecer e resolver uma descontinuidade"] },
          { id: "idu680_07_04", order: 4, title: "Aproximações LNAV, LNAV/VNAV, LP e LPV", objectives: ["Diferenciar LNAV, LNAV/VNAV, LP e LPV", "Selecionar e ativar uma aproximação"] },
          { id: "idu680_07_05", order: 5, title: "RNP manual e automático", objectives: ["Distinguir RNP manual e automático", "Explicar como o RNP afeta o CDI e os alertas"] },
          { id: "idu680_07_06", order: 6, title: "Arcos DME, padrões de espera e procedure turns", objectives: ["Programar arco DME e padrão de espera", "Diferenciar os tipos de entrada de espera"] },
          { id: "idu680_07_07", order: 7, title: "Aproximação perdida e curso para altitude", objectives: ["Executar a aproximação perdida", "Interpretar o curso para altitude"] },
        ],
      },
      {
        id: "idu680_08", order: 8, title: "TAWS — Terrain Awareness Warning System",
        lessons: [
          { id: "idu680_08_01", order: 1, title: "HTAWS: funções e classes", objectives: ["Listar as funções HTAWS suportadas", "Diferenciar as classes de TAWS"] },
          { id: "idu680_08_02", order: 2, title: "FLTA: envelope de busca e alertas", objectives: ["Descrever o envelope de busca FLTA", "Interpretar alertas de cautela e advertência"] },
          { id: "idu680_08_03", order: 3, title: "GPWS Modos 1 e 2", objectives: ["Explicar o Modo 1 (razão de descida)", "Explicar o Modo 2 (fechamento com terreno)"] },
          { id: "idu680_08_04", order: 4, title: "GPWS Modos 3, 4 e 5", objectives: ["Explicar os Modos 3, 4 e 5", "Reconhecer os avisos sonoros de cada modo"] },
          { id: "idu680_08_05", order: 5, title: "Inibições automáticas e manuais", objectives: ["Listar as inibições automáticas", "Aplicar a inibição manual corretamente"] },
        ],
      },
      {
        id: "idu680_09", order: 9, title: "Apêndice e Operação Avançada",
        lessons: [
          { id: "idu680_09_01", order: 1, title: "Traffic: TCAS-I, TCAS-II e TIS-A", objectives: ["Diferenciar TCAS-I, TCAS-II e TIS-A", "Interpretar os símbolos de tráfego"] },
          { id: "idu680_09_02", order: 2, title: "Remote Bugs Panel e WX-500", objectives: ["Operar o Remote Bugs Panel", "Interpretar os dados do WX-500"] },
          { id: "idu680_09_03", order: 3, title: "Datalink e Weather Radar", objectives: ["Interpretar NEXRAD e METAR gráfico", "Operar o radar meteorológico"] },
          { id: "idu680_09_04", order: 4, title: "Video, Round Dials e ECBU", objectives: ["Usar a página de vídeo", "Reconhecer o formato de mostradores redondos"] },
          { id: "idu680_09_05", order: 5, title: "Padrões SAR", objectives: ["Criar padrões SAR", "Selecionar pernas individuais do padrão"] },
        ],
      },
    ],
  },
  {
    id: "garmin_g1000",
    name: "Garmin G-1000",
    shortName: "G-1000",
    description: "Garmin G1000H Integrated Flight Deck — AW119Kx",
    sourceDoc: "190-01514-00 Rev A · mar/2013",
    icon: "Monitor",
    accent: "emerald",
    chapters: [
      {
        id: "g1000_01", order: 1, title: "Visão Geral do Sistema",
        lessons: [
          { id: "g1000_01_01", order: 1, title: "Arquitetura e LRUs", objectives: ["Listar os LRUs do G1000H", "Descrever a função de cada unidade"] },
          { id: "g1000_01_02", order: 2, title: "Controles do bezel do PFD", objectives: ["Identificar os controles do bezel", "Operar os knobs concêntricos"] },
          { id: "g1000_01_03", order: 3, title: "Cartões SD e atualização de banco de dados", objectives: ["Instalar e remover cartões SD com segurança", "Explicar o que cada cartão armazena"] },
          { id: "g1000_01_04", order: 4, title: "Power-up e inicialização do AHRS", objectives: ["Descrever a sequência de energização", "Interpretar a mensagem de alinhamento do AHRS"] },
          { id: "g1000_01_05", order: 5, title: "Operação normal e reversionária", objectives: ["Diferenciar os modos normal e reversionário", "Explicar a comutação automática em falha"] },
          { id: "g1000_01_06", order: 6, title: "Softkeys do PFD e do MFD", objectives: ["Navegar pelos níveis de softkeys do PFD", "Navegar pelos softkeys do MFD"] },
        ],
      },
      {
        id: "g1000_02", order: 2, title: "Instrumentos de Voo",
        lessons: [
          { id: "g1000_02_01", order: 1, title: "Indicador de velocidade e trend vector", objectives: ["Interpretar a fita de velocidade e o trend vector", "Reconhecer as faixas coloridas"] },
          { id: "g1000_02_02", order: 2, title: "Indicador de atitude e slip/skid", objectives: ["Interpretar o indicador de atitude", "Ler o indicador de slip/skid"] },
          { id: "g1000_02_03", order: 3, title: "Altímetro, selected altitude e baro transition", objectives: ["Ajustar pressão barométrica e altitude selecionada", "Interpretar o alerta de transição"] },
          { id: "g1000_02_04", order: 4, title: "VSI, VDI, glideslope e glidepath", objectives: ["Interpretar VSI, VDI, glideslope e glidepath", "Reconhecer as indicações NO GS e NO GP"] },
          { id: "g1000_02_05", order: 5, title: "HSI, CDI, bearing pointers e OBS", objectives: ["Interpretar o HSI nas duas apresentações", "Usar bearing pointers e o modo OBS"] },
          { id: "g1000_02_06", order: 6, title: "Alertas de altitude, MDA/DH e radar altímetro", objectives: ["Configurar MDA/DH", "Interpretar os alertas de altitude"] },
        ],
      },
      {
        id: "g1000_03", order: 3, title: "Sistema de Indicação de Motor (EIS)",
        lessons: [
          { id: "g1000_03_01", order: 1, title: "Página EIS no PFD", objectives: ["Localizar o EIS no PFD", "Identificar os parâmetros exibidos"] },
          { id: "g1000_03_02", order: 2, title: "Página Engine no MFD", objectives: ["Abrir a página Engine", "Localizar cada grupo de parâmetros"] },
          { id: "g1000_03_03", order: 3, title: "Parâmetros de motor e transmissão", objectives: ["Interpretar N1, N2, NR, TRQ e ITT", "Interpretar pressão e temperatura de óleo"] },
          { id: "g1000_03_04", order: 4, title: "Combustível, elétrico e hidráulico", objectives: ["Interpretar quantidade e pressão de combustível", "Interpretar voltímetro, amperímetro e pressão hidráulica"] },
        ],
      },
      {
        id: "g1000_04", order: 4, title: "COM/NAV/Transponder",
        lessons: [
          { id: "g1000_04_01", order: 1, title: "Operação COM e sintonia manual", objectives: ["Sintonizar frequências COM manualmente", "Ajustar volume e squelch"] },
          { id: "g1000_04_02", order: 2, title: "Sintonia automática e espaçamento de frequência", objectives: ["Sintonizar COM a partir das páginas de waypoint", "Selecionar espaçamento de 8.33 ou 25 kHz"] },
          { id: "g1000_04_03", order: 3, title: "Operação NAV e identificação Morse", objectives: ["Sintonizar e identificar estações NAV", "Usar a identificação Morse"] },
          { id: "g1000_04_04", order: 4, title: "GTX 33H Mode S: modos e código", objectives: ["Diferenciar os modos do transponder", "Inserir código pelos softkeys e pelo FMS"] },
          { id: "g1000_04_05", order: 5, title: "IDENT, código VFR e operação anormal", objectives: ["Acionar a função IDENT", "Reconhecer falhas de sintonia e microfone travado"] },
        ],
      },
      {
        id: "g1000_05", order: 5, title: "Gerenciamento de Voo",
        lessons: [
          { id: "g1000_05_01", order: 1, title: "Mapas: orientação, range, pan e auto zoom", objectives: ["Ajustar orientação, escala e pan do mapa", "Configurar o auto zoom"] },
          { id: "g1000_05_02", order: 2, title: "Waypoints: aeroportos, interseções, NDB, VOR e user", objectives: ["Selecionar waypoint por identificador, nome ou cidade", "Criar, editar e excluir user waypoints"] },
          { id: "g1000_05_03", order: 3, title: "Airspaces e alertas", objectives: ["Interpretar os alertas de espaço aéreo", "Ajustar o buffer de altitude"] },
          { id: "g1000_05_04", order: 4, title: "Direct-To e planejamento de voo", objectives: ["Executar Direct-To com e sem restrição de altitude", "Criar e armazenar planos de voo"] },
          { id: "g1000_05_05", order: 5, title: "Navegação vertical e altitude constraints", objectives: ["Designar uma altitude constraint", "Interpretar VDI e RVSI"] },
          { id: "g1000_05_06", order: 6, title: "Procedimentos, RAIM e navegação de plano", objectives: ["Carregar DP, STAR e aproximação", "Executar a predição de RAIM"] },
        ],
      },
      {
        id: "g1000_06", order: 6, title: "Prevenção de Riscos (Hazard Avoidance)",
        lessons: [
          { id: "g1000_06_01", order: 1, title: "SiriusXM Weather e produtos", objectives: ["Interpretar idade e expiração dos produtos", "Diferenciar NEXRAD, echo tops e cloud tops"] },
          { id: "g1000_06_02", order: 2, title: "HTerrain Proximity e HTerrain-SVS", objectives: ["Diferenciar HTerrain Proximity de HTerrain-SVS", "Interpretar as cores de terreno e obstáculo"] },
          { id: "g1000_06_03", order: 3, title: "HTAWS e Profile View", objectives: ["Interpretar alertas RTC, ITI, ROC e IOI", "Usar o Profile View"] },
          { id: "g1000_06_04", order: 4, title: "TIS e Garmin GTS Traffic", objectives: ["Diferenciar TIS de TAS", "Interpretar os símbolos de tráfego"] },
        ],
      },
      {
        id: "g1000_07", order: 7, title: "Recursos Adicionais",
        lessons: [
          { id: "g1000_07_01", order: 1, title: "Synthetic Vision Technology (SVT)", objectives: ["Ativar as funções do SVT", "Interpretar pathways e flight path marker"] },
          { id: "g1000_07_02", order: 2, title: "SafeTaxi, ChartView e FliteCharts", objectives: ["Usar os diagramas SafeTaxi", "Navegar por cartas ChartView e FliteCharts"] },
          { id: "g1000_07_03", order: 3, title: "Airport Directory, Scheduler e Flight Data Logging", objectives: ["Consultar o Airport Directory", "Programar mensagens no Scheduler e verificar o log"] },
        ],
      },
    ],
  },
];

export const getAW119AvionicsSection = (id) =>
  AW119_AVIONICS_SECTIONS.find((s) => s.id === id) || null;

export const getAW119AvionicsChapter = (sectionId, chapterId) =>
  getAW119AvionicsSection(sectionId)?.chapters.find((c) => c.id === chapterId) || null;

export const countSectionLessons = (section) =>
  section.chapters.reduce((sum, c) => sum + c.lessons.length, 0);

// Retorna a aula e os dados de navegação (anterior, próximo, capítulo)
export function findLesson(sectionId, lessonId) {
  const section = getAW119AvionicsSection(sectionId);
  if (!section) return null;

  const flat = [];
  section.chapters.forEach((chapter) => {
    chapter.lessons.forEach((lesson) => {
      flat.push({ ...lesson, chapterId: chapter.id, chapterTitle: chapter.title });
    });
  });

  const index = flat.findIndex((l) => l.id === lessonId);
  if (index === -1) return null;

  return {
    section,
    lesson: flat[index],
    chapter: section.chapters.find((c) => c.id === flat[index].chapterId) || null,
    prev: index > 0 ? flat[index - 1] : null,
    next: index < flat.length - 1 ? flat[index + 1] : null,
    position: index + 1,
    total: flat.length,
  };
}
