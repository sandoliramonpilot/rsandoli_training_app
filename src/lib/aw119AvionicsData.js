const lessons = (chapterId, titles) =>
  titles.map((title, index) => ({
    id: `${chapterId}_${String(index + 1).padStart(2, "0")}`,
    order: index + 1,
    title,
  }));

const chapter = (id, order, title, titles) => ({ id, order, title, lessons: lessons(id, titles) });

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
      chapter("idu680_01", 1, "Introdução ao IDU-680", ["Filosofia pilot-centered e redução de carga de trabalho", "Layout do bezel: botões L1–L8 e R1–R8", "Os quatro encoders e o controle de brilho", "Porta USB e modo de manutenção em solo", "Como usar este guia e o RFMS"]),
      chapter("idu680_02", 2, "Visão Geral do Sistema", ["Arquitetura e redundância entre IDUs", "Inicialização em solo: BIT, CRC e contagem de 2 minutos", "Inicialização em voo: QUICK START", "Modos Normal e Essential", "Monitores de fonte de dados e miscompare", "Convenções de cor e sistema de alertas"]),
      chapter("idu680_03", 3, "Simbologia das Telas", ["PFD: layout Basic-T e elementos principais", "Fitas de velocidade e altitude, bugs e trend vectors", "HSI, CDI e VDI", "Flight Path Marker e Hover Vector", "Skyway (Highway in the Sky)", "Mapa móvel, modos de orientação e pan", "NAV LOG e página Hover", "Modo de atitude incomum (unusual attitude)"]),
      chapter("idu680_04", 4, "Modos Reversionários", ["Os oito modos de falha (0 a 7)", "Tabela de status do PFD por modo", "Tabela de status do ND por modo", "Falha de GPS: LOI, LON, DR e VLON", "Falhas de ADC, AHRS, OAT e heading"]),
      chapter("idu680_05", 5, "Funções de Menu e Procedimentos", ["Filosofia de menu: EXIT, BACK e tiles", "Menu FPL: criar, editar, ativar, reverter e excluir plano", "Menu ACTV: plano ativo, VNAV, HOLD, DELETE", "Menu INFO e OBS", "Menus HDG, ASEL e BUGS", "Menu NRST e Direct", "Menus Time, BARO e FAULTS", "Menus SET FUEL, PAGE e DCLTR", "Sincronização de menu entre telas"]),
      chapter("idu680_06", 6, "Tutorial de Início Rápido", ["Power-up e ajuste de baro", "Criação de waypoint e ativação de plano", "Modo Essential e reversão entre PFD e MFD", "XFILL SYNC e sincronização piloto/copiloto"]),
      chapter("idu680_07", 7, "Procedimentos IFR", ["Plano ativo e NAV LOG", "Sequenciamento de waypoints e fly-over vs fly-by", "Direct-To e descontinuidades", "Aproximações LNAV, LNAV/VNAV, LP e LPV", "RNP manual e automático", "Arcos DME, padrões de espera e procedure turns", "Aproximação perdida e curso para altitude"]),
      chapter("idu680_08", 8, "TAWS — Terrain Awareness Warning System", ["HTAWS: funções e classes", "FLTA: envelope de busca e alertas", "GPWS Modos 1 e 2", "GPWS Modos 3, 4 e 5", "Inibições automáticas e manuais"]),
      chapter("idu680_09", 9, "Apêndice e Operação Avançada", ["Traffic: TCAS-I, TCAS-II e TIS-A", "Remote Bugs Panel e WX-500", "Datalink e Weather Radar", "Video, Round Dials e ECBU", "Padrões SAR"]),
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
      chapter("g1000_01", 1, "Visão Geral do Sistema", ["Arquitetura e LRUs", "Controles do bezel do PFD", "Cartões SD e atualização de banco de dados", "Power-up e inicialização do AHRS", "Operação normal e reversionária", "Softkeys do PFD e do MFD"]),
      chapter("g1000_02", 2, "Instrumentos de Voo", ["Indicador de velocidade e trend vector", "Indicador de atitude e slip/skid", "Altímetro, selected altitude e baro transition", "VSI, VDI, glideslope e glidepath", "HSI, CDI, bearing pointers e OBS", "Alertas de altitude, MDA/DH e radar altímetro"]),
      chapter("g1000_03", 3, "Sistema de Indicação de Motor (EIS)", ["Página EIS no PFD", "Página Engine no MFD", "Parâmetros de motor e transmissão", "Combustível, elétrico e hidráulico"]),
      chapter("g1000_04", 4, "COM/NAV/Transponder", ["Operação COM e sintonia manual", "Sintonia automática e espaçamento de frequência", "Operação NAV e identificação Morse", "GTX 33H Mode S: modos e código", "IDENT, código VFR e operação anormal"]),
      chapter("g1000_05", 5, "Gerenciamento de Voo", ["Mapas: orientação, range, pan e auto zoom", "Waypoints: aeroportos, interseções, NDB, VOR e user", "Airspaces e alertas", "Direct-To e planejamento de voo", "Navegação vertical e altitude constraints", "Procedimentos, RAIM e navegação de plano"]),
      chapter("g1000_06", 6, "Prevenção de Riscos (Hazard Avoidance)", ["SiriusXM Weather e produtos", "HTerrain Proximity e HTerrain-SVS", "HTAWS e Profile View", "TIS e Garmin GTS Traffic"]),
      chapter("g1000_07", 7, "Recursos Adicionais", ["Synthetic Vision Technology (SVT)", "SafeTaxi, ChartView e FliteCharts", "Airport Directory, Scheduler e Flight Data Logging"]),
    ],
  },
];

export const getAW119AvionicsSection = (id) => AW119_AVIONICS_SECTIONS.find((section) => section.id === id) || null;
export const getAW119AvionicsChapter = (sectionId, chapterId) => getAW119AvionicsSection(sectionId)?.chapters.find((item) => item.id === chapterId) || null;
export const countSectionLessons = (section) => section.chapters.reduce((sum, item) => sum + item.lessons.length, 0);
export const findLesson = (sectionId, lessonId) => {
  const section = getAW119AvionicsSection(sectionId);
  if (!section) return null;
  const chapter = section.chapters.find((item) => item.lessons.some((lesson) => lesson.id === lessonId));
  const lesson = chapter?.lessons.find((item) => item.id === lessonId);
  return lesson ? { section, chapter, lesson } : null;
};