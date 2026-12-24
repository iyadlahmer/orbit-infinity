export interface FlightStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface CapabilityItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly metric: string;
}

export interface DestinationItem {
  readonly id: string;
  readonly catalogNo: string;
  readonly name: string;
  readonly subtitle: string;
  readonly altitude: string;
  readonly duration: string;
  readonly highlight: string;
  readonly orbitInclination: string;
  readonly crewCapacity: string;
  readonly gravity: string;
  readonly launchSite: string;
  readonly recommendedTierId: string;
  readonly summary: string;
  readonly artworkType: "leo" | "lunar" | "tranquility";
}

export interface SpacecraftLayer {
  readonly id: string;
  readonly index: string;
  readonly name: string;
  readonly role: string;
  readonly summary: string;
  readonly specs: ReadonlyArray<{ readonly label: string; readonly value: string }>;
  readonly explodeOffset: number;
}

export interface ExpeditionTier {
  readonly id: string;
  readonly name: string;
  readonly flightCode: string;
  readonly price: string;
  readonly duration: string;
  readonly highlight: string;
  readonly manifestNotes: ReadonlyArray<string>;
  readonly featured: boolean;
  readonly barcodeSeed: string;
}

export const FLIGHT_STEPS: ReadonlyArray<FlightStep> = [
  {
    number: "01",
    title: "CHOOSE YOUR DESTINATION",
    description:
      "Select from low Earth orbit residency, lunar gateway passes, or surface excursions at Tranquility Base.",
  },
  {
    number: "02",
    title: "SELECT YOUR EXPERIENCE",
    description:
      "Pair your flight window with medical onboarding, zero-g acclimation, and mission specialist briefings.",
  },
  {
    number: "03",
    title: "RESERVE YOUR JOURNEY",
    description:
      "Lock your seat on the Orbital-07 manifest with a refundable telemetry deposit and receive boarding credentials.",
  },
];

export const CAPABILITIES: ReadonlyArray<CapabilityItem> = [
  {
    id: "destinations",
    title: "CURATED DESTINATIONS",
    description:
      "Three certified orbital corridors engineered for panoramic observation, microgravity science, and quiet awe.",
    metric: "03 CORRIDORS",
  },
  {
    id: "spacecraft",
    title: "ADVANCED SPACECRAFT",
    description:
      "Fully reusable Orbital-07 vehicles powered by closed-cycle methalox propulsion and dual-redundant guidance.",
    metric: "99.94% RELIABILITY",
  },
  {
    id: "crew",
    title: "WORLD-CLASS CREW",
    description:
      "Veteran test pilots, flight surgeons, and orbital engineers accompany every commercial passenger manifest.",
    metric: "14,200+ HRS",
  },
];

export const DESTINATIONS: ReadonlyArray<DestinationItem> = [
  {
    id: "leo",
    catalogNo: "CAT. NO. 01-LEO",
    name: "Low Earth Orbit Station",
    subtitle: "Orbital Horizon Residency",
    altitude: "420 km",
    duration: "3 Days",
    highlight: "16 Sunrises/Day",
    orbitInclination: "51.6°",
    crewCapacity: "6 Guests / 2 Crew",
    gravity: "0.00g Microgravity",
    launchSite: "Pad 39-C · Cape Sector",
    recommendedTierId: "orbital-standard",
    summary:
      "Docked above the atmospheric limb, Horizon Station rotates through sixteen cobalt dawns every twenty-four hours with floor-to-ceiling quartz cupolas.",
    artworkType: "leo",
  },
  {
    id: "lunar",
    catalogNo: "CAT. NO. 02-LUN",
    name: "Lunar Orbital Gateway",
    subtitle: "Cislunar Deep-Space Loop",
    altitude: "384,400 km",
    duration: "7 Days",
    highlight: "Far-Side Pass",
    orbitInclination: "NRHO Polar",
    crewCapacity: "4 Guests / 2 Crew",
    gravity: "0.00g Trans-Lunar",
    launchSite: "Pad 39-C · Cape Sector",
    recommendedTierId: "lunar-flyby",
    summary:
      "Ride a free-return trajectory past the lunar terminator, observing Earthrise across radio-silent craters during the far-side occultation pass.",
    artworkType: "lunar",
  },
  {
    id: "tranquility",
    catalogNo: "CAT. NO. 03-TRQ",
    name: "Tranquility Base",
    subtitle: "Mare Tranquillitatis Habitat",
    altitude: "Surface Landing",
    duration: "12 Days",
    highlight: "0.16g EVA",
    orbitInclination: "0.67°N 23.47°E",
    crewCapacity: "4 Guests / 2 Crew",
    gravity: "0.16g Lunar Surface",
    launchSite: "Pad 39-A · Heavy Bay",
    recommendedTierId: "lunar-flyby",
    summary:
      "Descend through pressurized basalt dust to our archival surface outpost for guided regolith traverses and uninterrupted celestial horizon views.",
    artworkType: "tranquility",
  },
];

export const SPACECRAFT_LAYERS: ReadonlyArray<SpacecraftLayer> = [
  {
    id: "capsule",
    index: "01",
    name: "Crew Command Capsule",
    role: "Pressurized Habitation & Observation",
    summary:
      "Six-passenger ergonomic cabin crowned by a monolithic quartz panoramic cupola engineered for distortion-free orbital photography.",
    specs: [
      { label: "INTERNAL VOLUME", value: "38.4 m³" },
      { label: "CABIN PRESSURE", value: "101.3 kPa" },
      { label: "WINDOW OPTICS", value: "Fused Quartz" },
      { label: "CREW RATING", value: "6 PAX + 2" },
    ],
    explodeOffset: -1.45,
  },
  {
    id: "docking",
    index: "02",
    name: "Pressurized Docking Ring",
    role: "Universal Orbital Berthing Adapter",
    summary:
      "Active magnetic soft-capture interface allowing autonomous rendezvous with Low Earth Orbit Station and Lunar Gateway ports.",
    specs: [
      { label: "RING DIAMETER", value: "1.82 m" },
      { label: "CAPTURE MODE", value: "LIDAR Auto" },
      { label: "AIRLOCK CYCLE", value: "4 min 20 s" },
      { label: "SEAL TYPE", value: "Dual Viton" },
    ],
    explodeOffset: -0.45,
  },
  {
    id: "shield",
    index: "03",
    name: "Ceramic Thermal Shield",
    role: "Reusable Reentry Protection",
    summary:
      "Hexagonal silicon-carbide ablative matrix rated for multiple Mach-25 atmospheric entries without tile replacement.",
    specs: [
      { label: "PEAK THERMAL", value: "1,650 °C" },
      { label: "TILE COUNT", value: "1,248 Hex" },
      { label: "ENTRY LOAD", value: "3.2 G max" },
      { label: "TURNAROUND", value: "72 Hours" },
    ],
    explodeOffset: 0.55,
  },
  {
    id: "propulsion",
    index: "04",
    name: "Methalox Propulsion Core",
    role: "Closed-Cycle Orbital Maneuvering",
    summary:
      "Gimballed liquid-methane / LOX engine cluster delivering deep-throttle precision for trans-lunar injection and powered descent.",
    specs: [
      { label: "PROPELLANT", value: "CH₄ / LOX" },
      { label: "VACUUM THRUST", value: "440 kN" },
      { label: "SPECIFIC IMP.", value: "378 s" },
      { label: "RESTART LIMIT", value: "25 Cycles" },
    ],
    explodeOffset: 1.55,
  },
];

export const EXPEDITION_TIERS: ReadonlyArray<ExpeditionTier> = [
  {
    id: "suborbital-hop",
    name: "SUBORBITAL HOP",
    flightCode: "FLT-004-SUB",
    price: "$185,000",
    duration: "90 Min Flight",
    highlight: "Karman Line Crossing",
    manifestNotes: [
      "Apogee at 107 km above mean sea level",
      "6 minutes of continuous weightlessness",
      "Same-day medical brief & launch suit fitting",
    ],
    featured: false,
    barcodeSeed: "101100101110010101100110101",
  },
  {
    id: "orbital-standard",
    name: "ORBITAL-07 STANDARD",
    flightCode: "FLT-007-ORB",
    price: "$450,000",
    duration: "3 Days",
    highlight: "Full Orbital Residency",
    manifestNotes: [
      "72 hours aboard Low Earth Orbit Station",
      "16 daily sunrise cycles from panoramic cupola",
      "Private cabin berth & chef-curated flight galley",
    ],
    featured: true,
    barcodeSeed: "110101100101110100110101110",
  },
  {
    id: "lunar-flyby",
    name: "LUNAR FLYBY",
    flightCode: "FLT-012-LUN",
    price: "$1,250,000",
    duration: "7 Days",
    highlight: "Free-Return Lunar Trajectory",
    manifestNotes: [
      "384,400 km cislunar outbound transit",
      "Close-approach far-side occultation orbit",
      "Full centrifuge & EVA qualification included",
    ],
    featured: false,
    barcodeSeed: "100111010110100111010011011",
  },
];

export const LAUNCH_WINDOWS: ReadonlyArray<string> = [
  "Q2 2027 — Window Alpha (Apr 18)",
  "Q3 2027 — Window Bravo (Jul 09)",
  "Q4 2027 — Window Charlie (Oct 22)",
  "Q1 2028 — Window Delta (Jan 14)",
];
