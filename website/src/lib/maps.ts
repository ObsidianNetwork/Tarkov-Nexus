export interface MapFaqItem {
  question: string;
  answer: string;
}

export interface TarkovMapInfo {
  slug: string;
  name: string;
  environment: string;
  logIds: string[];
  tagline: string;
  description: string;
  navigationChallenges: string[];
  howNexusHelps: string[];
  faqs: MapFaqItem[];
}

export const MAPS: TarkovMapInfo[] = [
  {
    slug: 'customs',
    name: 'Customs',
    environment: 'Industrial corridors and multi-floor dorms',
    logIds: ['bigmap', 'customs'],
    tagline: 'Track river crossings, Dorms floors, and conditional extracts across Customs in real time.',
    description:
      'Live Customs map tracker for Escape from Tarkov. Auto-detects Customs raids, plots PrintScreen coordinates onto tarkov.dev, and shares squad pins for PvP and PvE.',
    navigationChallenges: [
      'Early-wipe quests pack squads into narrow choke points around Big Red, Construction, and New Gas.',
      'Conditional extracts like Dorms V-Ex, Smuggler Boat, and ZB-1012 make orienting quickly essential.',
      'Three-story and two-story Dorms callouts get messy fast when multiple teammates flank.'
    ],
    howNexusHelps: [
      'Switches automatically to Customs when local EFT logs record a bigmap or customs raid.',
      'Plots exact X, Y, Z coordinates from PrintScreen filenames onto tarkov.dev so you confirm Dorms or Stronghold buildings immediately.',
      'Shares live teammate pins in a free party room during chaotic Dorms or Fortress fights.'
    ],
    faqs: [
      {
        question: 'Does Tarkov Nexus detect Customs automatically?',
        answer:
          'Yes. Tarkov Nexus matches Escape from Tarkov log entries for both bigmap and customs so the Customs map opens before you even leave spawn.'
      },
      {
        question: 'Can I see my squad inside Dorms or Stronghold on Customs?',
        answer:
          'Yes. Whenever you or a teammate in your party room presses PrintScreen, their marker updates on the shared Customs map alongside yours.'
      }
    ]
  },
  {
    slug: 'woods',
    name: 'Woods',
    environment: 'Wide forest terrain and unmarked minefields',
    logIds: ['woods'],
    tagline: 'Verify your spawn, avoid perimeter minefields, and locate extracts across Woods without guessing.',
    description:
      'Live Woods map tracker for Escape from Tarkov. Plot PrintScreen coordinates onto tarkov.dev to avoid minefields, find USEC Camp, and guide your squad in PvP or PvE.',
    navigationChallenges: [
      'Dense pine trees and rolling hills look identical right after spawning near USEC Camp or Scav Bunker.',
      'Unmarked border minefields around USEC Camp and the northern edge punish wrong turns.',
      'Snipers and wide-open sightlines around Sawmill leave little time to study a static map.'
    ],
    howNexusHelps: [
      'Detects woods raid logs automatically and opens the Woods map on your second monitor or compact overlay.',
      'Shows your exact PrintScreen position within seconds of spawning so you know which side of Sawmill or Sniper Rock you started on.',
      'Keeps duo and trio pins visible across long forest flanks where visual callouts break down.'
    ],
    faqs: [
      {
        question: 'How does Tarkov Nexus help avoid Woods minefields?',
        answer:
          'Pressing PrintScreen right after spawn places your marker directly on tarkov.dev so you can see nearby minefield boundaries, USEC Camp, and your extract direction immediately.'
      },
      {
        question: 'Does Woods tracking work in Escape from Tarkov PvE mode?',
        answer:
          'Yes. Woods log detection, PrintScreen coordinate plotting, and squad party rooms work identically in PvE and PvP raids.'
      }
    ]
  },
  {
    slug: 'shoreline',
    name: 'Shoreline',
    environment: 'Coastal terrain and three-wing Health Resort',
    logIds: ['shoreline'],
    tagline: 'Navigate Health Resort wings, Pier extracts, and rural spawns on Shoreline with live pins.',
    description:
      'Live Shoreline map tracker for Escape from Tarkov. Sync PrintScreen coordinates to tarkov.dev to orient spawns, Health Resort wings, and squad positions.',
    navigationChallenges: [
      'Eastern and western spawns look similar until you reach a landmark like Weather Station or Road to Customs.',
      'Health Resort spans East, West, and Admin wings with overlapping room quests and floor layouts.',
      'Long rotations between Resort, Pier, and Tunnel extracts require clean timing for squads.'
    ],
    howNexusHelps: [
      'Auto-switches to Shoreline from local game logs as soon as the raid loads.',
      'Plots PrintScreen coordinates onto tarkov.dev so you verify East vs West Resort positioning and nearby stashes.',
      'Overlays optional TarkovTracker quest objectives so you plan a single clean Resort and Village route.'
    ],
    faqs: [
      {
        question: 'Can Tarkov Nexus show TarkovTracker quests on Shoreline?',
        answer:
          'Yes. Connect your optional TarkovTracker.org API token in Settings to see active Shoreline task markers alongside your live position.'
      },
      {
        question: 'Does it require reading game memory on Shoreline?',
        answer:
          'No. Like every map in Tarkov Nexus, Shoreline tracking relies strictly on local game logs and PrintScreen filename coordinates.'
      }
    ]
  },
  {
    slug: 'interchange',
    name: 'Interchange',
    environment: 'Multi-level Ultra Mall and underground parking',
    logIds: ['interchange'],
    tagline: 'Track your position across Ultra Mall stores, back warehouses, and underground parking.',
    description:
      'Live Interchange map tracker for Escape from Tarkov. Auto-detect Interchange raids, plot PrintScreen coordinates on tarkov.dev, and track squadmates inside the mall.',
    navigationChallenges: [
      'Inside Ultra Mall, three vertical levels (parking garage, main concourse, upper stores) overlap on 2D views.',
      'Back-of-mall corridors behind Goshan, OLI, and IDEA are easy to mix up during fights.',
      'Co-op and railway/emercom extract rotations benefit from clear teammate positioning.'
    ],
    howNexusHelps: [
      'Automatically switches to Interchange from your EFT logs without manual menu clicks.',
      'Reads 3D coordinates including elevation (Y) from PrintScreen filenames so tarkov.dev can display your position accurately.',
      'Keeps your compact circular or square map window pinned cleanly if you play on one screen.'
    ],
    faqs: [
      {
        question: 'Does Tarkov Nexus handle multi-floor buildings like Interchange?',
        answer:
          'Yes. Escape from Tarkov encodes your vertical coordinate alongside horizontal X and Z values in every PrintScreen filename, which Tarkov Nexus forwards to tarkov.dev.'
      },
      {
        question: 'Can my teammates see which wing of the mall I am in?',
        answer:
          'Yes. Join a free party room in Tarkov Nexus and press PrintScreen whenever you want to update your marker for your squad.'
      }
    ]
  },
  {
    slug: 'reserve',
    name: 'Reserve',
    environment: 'Military base, knight buildings, and D-2 bunker',
    logIds: ['rezervbase', 'rezerv_base', 'reserve'],
    tagline: 'Orient above-ground bunkers, Pawn buildings, and underground D-2 routes on Reserve.',
    description:
      'Live Reserve map tracker for Escape from Tarkov. Supports rezerv_base auto-detection, PrintScreen coordinate sync to tarkov.dev, and free squad tracking.',
    navigationChallenges: [
      'Pawn, Knight, and Bishop buildings share similar architecture around the helicopter courtyard.',
      'The underground D-2 bunker network weaves beneath multiple surface buildings and Raider spawns.',
      'Extracts carry strict conditions like Cliff Descent, Hermetic Door alarm, or Train arrival.'
    ],
    howNexusHelps: [
      'Handles Reserve log identifiers including rezervbase, rezerv_base, and reserve seamlessly.',
      'Plots PrintScreen coordinates to verify whether you are under White Pawn, King, or heading toward D-2.',
      'Shares squad markers in real time so nobody loses track of teammates underground.'
    ],
    faqs: [
      {
        question: 'Is the rezerv_base map detection issue fixed?',
        answer:
          'Yes. Current releases (v3.4.1 and newer) map rezervbase, rezerv_base, and reserve cleanly to Reserve on tarkov.dev.'
      },
      {
        question: 'Does Reserve tracking work underground near D-2?',
        answer:
          'Yes. PrintScreen filenames still record valid map coordinates inside the bunker complex so your marker updates on tarkov.dev.'
      }
    ]
  },
  {
    slug: 'lighthouse',
    name: 'Lighthouse',
    environment: 'Linear coastal highway, Chalets, and Water Treatment',
    logIds: ['lighthouse'],
    tagline: 'Coordinate Water Treatment Rogue approaches and coastal spawns on Lighthouse.',
    description:
      'Live Lighthouse map tracker for Escape from Tarkov. Auto-detect Lighthouse raids, sync PrintScreen coordinates to tarkov.dev, and share squad positions.',
    navigationChallenges: [
      'Coastal rock spawns near Southern Road and Merin leave players exposed along the main highway.',
      'Approaching the Rogue Water Treatment Plant requires tight squad spacing and clear building callouts.',
      'Long vertical elevation changes between Chalets, Village, and Lighthouse island disorient newer players.'
    ],
    howNexusHelps: [
      'Opens Lighthouse automatically via local EFT log detection.',
      'Shows your exact marker near Chalets or Building 1, 2, and 3 on Water Treatment with one PrintScreen press.',
      'Tracks your squadmates across sniping ridges and the Water Treatment compound for free.'
    ],
    faqs: [
      {
        question: 'Can Tarkov Nexus help learn Rogue Water Treatment routes?',
        answer:
          'Yes. Pairing tarkov.dev map markers with live PrintScreen updates helps you verify safe approach angles and extract paths without guessing.'
      },
      {
        question: 'Does Lighthouse require a paid Tarkov Market subscription?',
        answer:
          'No. Tarkov Nexus connects directly to free tarkov.dev maps and includes free squad sharing.'
      }
    ]
  },
  {
    slug: 'streets-of-tarkov',
    name: 'Streets of Tarkov',
    environment: 'Dense multi-block urban grid and interior apartments',
    logIds: ['tarkovstreets', 'streets'],
    tagline: 'Navigate dense city blocks, LexOs, and dozens of Streets extracts without getting turned around.',
    description:
      'Live Streets of Tarkov map tracker. Auto-detects Streets raids, plots PrintScreen coordinates on tarkov.dev, and keeps squads oriented across complex city blocks.',
    navigationChallenges: [
      'Streets of Tarkov has one of the highest building densities and largest extract lists in the game.',
      'Connected courtyards, Concordia basements, and multi-story apartments break mental orientation fast.',
      'Squads splitting between Pinewood, LexOs, and Klimov Street easily lose track of friendly angles.'
    ],
    howNexusHelps: [
      'Matches both tarkovstreets and streets log identifiers to open the Streets map automatically.',
      'Pinpoints exact street corners, courtyard entrances, and apartment blocks from PrintScreen coordinates.',
      'Displays live teammate markers in your party room so urban flanks stay coordinated.'
    ],
    faqs: [
      {
        question: 'Is Streets of Tarkov supported on the compact map window?',
        answer:
          'Yes. You can view Streets of Tarkov either in a full browser tab on tarkov.dev or inside Tarkov Nexus compact circle and square map windows.'
      },
      {
        question: 'Are Streets extracts shown alongside my live position?',
        answer:
          'Yes. Tarkov Nexus syncs your live position directly onto tarkov.dev, which includes extracts, spawns, keys, and optional TarkovTracker quest pins.'
      }
    ]
  },
  {
    slug: 'factory',
    name: 'Factory',
    environment: 'Tight indoor CQB warehouse and underground tunnels',
    logIds: ['factory', 'factory_day', 'factory_night', 'factory4_day', 'factory4_night'],
    tagline: 'Support day and night Factory raids with automatic map detection and fast overlay access.',
    description:
      'Live Factory map tracker for Escape from Tarkov. Auto-detects Day and Night Factory raids and syncs PrintScreen positions to tarkov.dev.',
    navigationChallenges: [
      'Rapid PvP spawns leave seconds to identify Gate 3, Med Tent, or Office wing exits.',
      'Subterranean tunnels below Silos and Forklift hall twist back under different angles.',
      'Night Factory raids make orienting toward locked or conditional extracts harder.'
    ],
    howNexusHelps: [
      'Normalizes all day and night Factory log IDs (factory4_day, factory4_night, and aliases) cleanly to tarkov.dev.',
      'Updates your marker immediately on PrintScreen without alt-tabbing out of fast raids.',
      'Provides a compact frameless circle or square overlay window for quick extract checks.'
    ],
    faqs: [
      {
        question: 'Does Tarkov Nexus support Night Factory as well as Day Factory?',
        answer:
          'Yes. Tarkov Nexus resolves day and night Factory variants automatically to the canonical Factory interactive map on tarkov.dev.'
      },
      {
        question: 'Can I keep the map visible without a second monitor on Factory?',
        answer:
          'Yes. The built-in compact circle and square map windows stay lightweight above the game.'
      }
    ]
  },
  {
    slug: 'the-lab',
    name: 'The Lab',
    environment: 'Multi-level underground facility with keycard extracts',
    logIds: ['laboratory', 'labs'],
    tagline: 'Track basement tunnels, Server Room, and elevator extracts across The Lab.',
    description:
      'Live The Lab map tracker for Escape from Tarkov. Auto-detects laboratory raids, syncs PrintScreen coordinates to tarkov.dev, and shares squad markers.',
    navigationChallenges: [
      'Symmetrical hallways across Basement, Main Floor, and Upper Offices blur orientation mid-fight.',
      'Multiple elevator, garage, and sewage extracts require power switches or keycards in different wings.',
      'Raider pushes and tight corridors make pausing to read static maps risky.'
    ],
    howNexusHelps: [
      'Detects laboratory and labs log entries automatically when loading in.',
      'Maps PrintScreen coordinates cleanly onto tarkov.dev interactive Lab floors.',
      'Keeps your squad visible in one shared room across multi-level rotations.'
    ],
    faqs: [
      {
        question: 'Does Tarkov Nexus detect The Lab automatically?',
        answer:
          'Yes. Both laboratory and labs map identifiers resolve cleanly to the-lab on tarkov.dev.'
      },
      {
        question: 'Does it inject anything into the game client on Labs?',
        answer:
          'No. Tarkov Nexus only reads local EFT logs and PrintScreen filename coordinates.'
      }
    ]
  },
  {
    slug: 'ground-zero',
    name: 'Ground Zero',
    environment: 'Starter city block with TerraGroup, Nakatani, and underground garage',
    logIds: ['groundzero', 'ground-zero', 'sandbox', 'sandbox_high'],
    tagline: 'Help new players and squads learn Ground Zero spawns, quests, and extracts right away.',
    description:
      'Live Ground Zero map tracker for Escape from Tarkov. Supports both level-bracket Ground Zero queues, PrintScreen coordinate sync to tarkov.dev, and squad sharing.',
    navigationChallenges: [
      'First-raid players often spawn inside unfamiliar TerraGroup or Capital Insight buildings.',
      'Underground utility tunnels connect across the map beneath sniper overlooks and claymore rooms.',
      'Starter quests spread across Empire, Fusion, Emercom, and Mira Ave flare extract.'
    ],
    howNexusHelps: [
      'Resolves both standard and high-level Ground Zero log IDs (sandbox and sandbox_high) automatically.',
      'Helps new players verify extracts like Emercom Checkpoint, Nakatani Basement Stairs, and Mira Ave flare.',
      'Pairs with optional TarkovTracker quests so starter tasks show directly on the map.'
    ],
    faqs: [
      {
        question: 'Are both Ground Zero level brackets detected?',
        answer:
          'Yes. Tarkov Nexus maps groundzero, ground-zero, sandbox, and sandbox_high log identifiers to Ground Zero on tarkov.dev.'
      },
      {
        question: 'Is Ground Zero tracking free for new players?',
        answer:
          'Yes. Tarkov Nexus is 100% free and MIT open source, including squad party rooms for playing with friends.'
      }
    ]
  }
];

export const getMapBySlug = (slug: string): TarkovMapInfo | undefined =>
  MAPS.find((m) => m.slug === slug);
