// Estrutura de conteúdo do módulo Aviônicos — AW119
// Fontes: Garmin G1000H Pilot's Guide (190-01514-00 Rev A) e
// Genesys IDU-680 EFIS 8.0K Rotorcraft (64-000098-080K Rev A)
// Material transcrito, dependente de validação técnica aeronáutica.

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
        id: "idu680_01",
        order: 1,
        title: "Introdução ao IDU-680",
        lessons: [
          { id: "idu680_01_01", order: 1, title: "Filosofia pilot-centered e redução de carga de trabalho" },
          { id: "idu680_01_02", order: 2, title: "Layout do bezel: botões L1–L8 e R1–R8" },
          { id: "idu680_01_03", order: 3, title: "Os quatro encoders e o controle de brilho" },
          { id: "idu680_01_04", order: 4, title: "Porta USB e modo de manutenção em solo" },
          { id: "idu680_01_05", order: 5, title: "Como usar este guia e o RFMS" },
        ],
      },
      {
        id: "idu680_02",
        order: 2,
        title: "Visão Geral do Sistema",
        lessons: [
          { id: "idu680_02_01", order: 1, title: "Arquitetura e redundância entre IDUs" },
          { id: "idu680_02_02", order: 2, title: "Inicialização em solo: BIT, CRC e contagem de 2 minutos" },
          { id: "idu680_02_03", order: 3, title: "Inicialização em voo: QUICK START" },
          { id: "idu680_02_04", order: 4, title: "Modos Normal e Essential" },
          { id: "idu680_02_05", order: 5, title: "Monitores de fonte de dados e miscompare" },
          { id: "idu680_02_06", order: 6, title: "Convenções de cor e sistema de alertas" },
        ],
      },
      {
        id: "idu680_03",
        order: 3,
        title: "Simbologia das Telas",
        lessons: [
          { id: "idu680_03_01", order: 1, title: "PFD: layout Basic-T e elementos principais" },
          { id: "idu680_03_02", order: 2, title: "Fitas de velocidade e altitude, bugs e trend vectors" },
          { id: "idu680_03_03", order: 3, title: "HSI, CDI e VDI" },
          { id: "idu680_03_04", order: 4, title: "Flight Path Marker e Hover Vector" },
          { id: "idu680_03_05", order: 5, title: "Skyway (Highway in the Sky)" },
          { id: "idu680_03_06", order: 6, title: "Mapa móvel, modos de orientação e pan" },
          { id: "idu680_03_07", order: 7, title: "NAV LOG e página Hover" },
          { id: "idu680_03_08", order: 8, title: "Modo de atitude incomum (unusual attitude)" },
        ],
      },
      {
        id: "idu680_04",
        order: 4,
        title: "Modos Reversionários",
        lessons: [
          { id: "idu680_04_01", order: 1, title: "Os oito modos de falha (0 a 7)" },
          { id: "idu680_04_02", order: 2, title: "Tabela de status do PFD por modo" },
          { id: "idu680_04_03", order: 3, title: "Tabela de status do ND por modo" },
          { id: "idu680_04_04", order: 4, title: "Falha de GPS: LOI, LON, DR e VLON" },
          { id: "idu680_04_05", order: 5, title: "Falhas de ADC, AHRS, OAT e heading" },
        ],
      },
      {
        id: "idu680_05",
        order: 5,
        title: "Funções de Menu e Procedimentos",
        lessons: [
          { id: "idu680_05_01", order: 1, title: "Filosofia de menu: EXIT, BACK e tiles" },
          { id: "idu680_05_02", order: 2, title: "Menu FPL: criar, editar, ativar, reverter e excluir plano" },
          { id: "idu680_05_03", order: 3, title: "Menu ACTV: plano ativo, VNAV, HOLD, DELETE" },
          { id: "idu680_05_04", order: 4, title: "Menu INFO e OBS" },
          { id: "idu680_05_05", order: 5, title: "Menus HDG, ASEL e BUGS" },
          { id: "idu680_05_06", order: 6, title: "Menu NRST e Direct" },
          { id: "idu680_05_07", order: 7, title: "Menus Time, BARO e FAULTS" },
          { id: "idu680_05_08", order: 8, title: "Menus SET FUEL, PAGE e DCLTR" },
          { id: "idu680_05_09", order: 9, title: "Sincronização de menu entre telas" },
        ],
      },
      {
        id: "idu680_06",
        order: 6,
        title: "Tutorial de Início Rápido",
        lessons: [
          { id: "idu680_06_01", order: 1, title: "Power-up e ajuste de baro" },
          { id: "idu680_06_02", order: 2, title: "Criação de waypoint e ativação de plano" },
          { id: "idu680_06_03", order: 3, title: "Modo Essential e reversão entre PFD e MFD" },
          { id: "idu680_06_04", order: 4, title: "XFILL SYNC e sincronização piloto/copiloto" },
        ],
      },
      {
        id: "idu680_07",
        order: 7,
        title: "Procedimentos IFR",
        lessons: [
          { id: "idu680_07_01", order: 1, title: "Plano ativo e NAV LOG" },
          { id: "idu680_07_02", order: 2, title: "Sequenciamento de waypoints e fly-over vs fly-by" },
          { id: "idu680_07_03", order: 3, title: "Direct-To e descontinuidades" },
          { id: "idu680_07_04", order: 4, title: "Aproximações LNAV, LNAV/VNAV, LP e LPV" },
          { id: "idu680_07_05", order: 5, title: "RNP manual e automático" },
          { id: "idu680_07_06", order: 6, title: "Arcos DME, padrões de espera e procedure turns" },
          { id: "idu680_07_07", order: 7, title: "Aproximação perdida e curso para altitude" },
        ],
      },
      {
        id: "idu680_08",
        order: 8,
        title: "TAWS — Terrain Awareness Warning System",
        lessons: [
          { id: "idu680_08_01", order: 1, title: "HTAWS: funções e classes" },
          { id: "idu680_08_02", order: 2, title: "FLTA: envelope de busca e alertas" },
          { id: "idu680_08_03", order: 3, title: "GPWS Modos 1 e 2" },
          { id: "idu680_08_04", order: 4, title: "GPWS Modos 3, 4 e 5" },
          { id: "idu680_08_05", order: 5, title: "Inibições automáticas e manuais" },
        ],
      },
      {
        id: "idu680_09",
        order: 9,
        title: "Apêndice e Operação Avançada",
        lessons: [
          { id: "idu680_09_01", order: 1, title: "Traffic: TCAS-I, TCAS-II e TIS-A" },
          { id: "idu680_09_02", order: 2, title: "Remote Bugs Panel e WX-500" },
          { id: "idu680_09_03", order: 3, title: "Datalink e Weather Radar" },
          { id: "idu680_09_04", order: 4, title: "Video, Round Dials e ECBU" },
          { id: "idu680_09_05", order: 5, title: "Padrões SAR" },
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
        id: "g1000_01",
        order: 1,
        title: "Visão Geral do Sistema",
        lessons: [
          { id: "g1000_01_01", order: 1, title: "Arquitetura e LRUs" },
          { id: "g1000_01_02", order: 2, title: "Controles do bezel do PFD" },
          { id: "g1000_01_03", order: 3, title: "Cartões SD e atualização de banco de dados" },
          { id: "g1000_01_04", order: 4, title: "Power-up e inicialização do AHRS" },
          { id: "g1000_01_05", order: 5, title: "Operação normal e reversionária" },
          { id: "g1000_01_06", order: 6, title: "Softkeys do PFD e do MFD" },
        ],
      },
      {
        id: "g1000_02",
        order: 2,
        title: "Instrumentos de Voo",
        lessons: [
          { id: "g1000_02_01", order: 1, title: "Indicador de velocidade e trend vector" },
          { id: "g1000_02_02", order: 2, title: "Indicador de atitude e slip/skid" },
          { id: "g1000_02_03", order: 3, title: "Altímetro, selected altitude e baro transition" },
          { id: "g1000_02_04", order: 4, title: "VSI, VDI, glideslope e glidepath" },
          { id: "g1000_02_05", order: 5, title: "HSI, CDI, bearing pointers e OBS" },
          { id: "g1000_02_06", order: 6, title: "Alertas de altitude, MDA/DH e radar altímetro" },
        ],
      },
      {
        id: "g1000_03",
        order: 3,
        title: "Sistema de Indicação de Motor (EIS)",
        lessons: [
          { id: "g1000_03_01", order: 1, title: "Página EIS no PFD" },
          { id: "g1000_03_02", order: 2, title: "Página Engine no MFD" },
          { id: "g1000_03_03", order: 3, title: "Parâmetros de motor e transmissão" },
          { id: "g1000_03_04", order: 4, title: "Combustível, elétrico e hidráulico" },
        ],
      },
      {
        id: "g1000_04",
        order: 4,
        title: "COM/NAV/Transponder",
        lessons: [
          { id: "g1000_04_01", order: 1, title: "Operação COM e sintonia manual" },
          { id: "g1000_04_02", order: 2, title: "Sintonia automática e espaçamento de frequência" },
          { id: "g1000_04_03", order: 3, title: "Operação NAV e identificação Morse" },
          { id: "g1000_04_04", order: 4, title: "GTX 33H Mode S: modos e código" },
          { id: "g1000_04_05", order: 5, title: "IDENT, código VFR e operação anormal" },
        ],
      },
      {
        id: "g1000_05",
        order: 5,
        title: "Gerenciamento de Voo",
        lessons: [
          { id: "g1000_05_01", order: 1, title: "Mapas: orientação, range, pan e auto zoom" },
          { id: "g1000_05_02", order: 2, title: "Waypoints: aeroportos, interseções, NDB, VOR e user" },
          { id: "g1000_05_03", order: 3, title: "Airspaces e alertas" },
          { id: "g1000_05_04", order: 4, title: "Direct-To e planejamento de voo" },
          { id: "g1000_05_05", order: 5, title: "Navegação vertical e altitude constraints" },
          { id: "g1000_05_06", order: 6, title: "Procedimentos, RAIM e navegação de plano" },
        ],
      },
      {
        id: "g1000_06",
        order: 6,
        title: "Prevenção de Riscos (Hazard Avoidance)",
        lessons: [
          { id: "g1000_06_01", order: 1, title: "SiriusXM Weather e produtos" },
          { id: "g1000_06_02", order: 2, title: "HTerrain Proximity e HTerrain-SVS" },
          { id: "g1000_06_03", order: 3, title: "HTAWS e Profile View" },
          { id: "g1000_06_04", order: 4, title: "TIS e Garmin GTS Traffic" },
        ],
      },
      {
        id: "g1000_07",
        order: 7,
        title: "Recursos Adicionais",
        lessons: [
          { id: "g1000_07_01", order: 1, title: "Synthetic Vision Technology (SVT)" },
          { id: "g1000_07_02", order: 2, title: "SafeTaxi, ChartView e FliteCharts" },
          { id: "g1000_07_03", order: 3, title: "Airport Directory, Scheduler e Flight Data Logging" },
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
