export const TOPS_MENU = [
  {
    id: "marques",
    title: "Top Marques",
    href: "/tops/marques",
    priority: 0.9
  },
  {
    id: "general",
    title: "Top 100 Général",
    href: "/tops/modeles",
    priority: 0.9
  },
  {
    id: "breaks",
    title: "Meilleurs Breaks",
    href: "/tops/breaks",
    priority: 0.9
  },
  {
    id: "manual",
    title: "Boîte Manuelle",
    href: "/tops/manuelle",
    priority: 0.9
  },
  {
    id: "ev",
    title: "Top Électriques",
    href: "/tops/electrique",
    priority: 0.9
  },
  {
    id: "diesel",
    title: "Top Diesel",
    href: "/tops/diesel",
    priority: 0.9
  },
  {
    id: "petrol",
    title: "Top Essence",
    href: "/tops/essence",
    priority: 0.9
  },
  {
    id: "phev",
    title: "Top Hybrides",
    href: "/tops/hybride",
    priority: 0.9
  },
  {
    id: "convertible",
    title: "Top Découvrables",
    href: "/tops/decouvrables",
    priority: 0.9
  },

];

export type GrammaticalGender = "masculine" | "feminine";
export type SegmentDef = { code: string; label: string; singularLabel?: string };

export const MACRO_CONFIG: { label: string; segments: SegmentDef[]; gender: GrammaticalGender }[] = [
  {
    label: "Berline / Hatch",
    gender: "feminine",
    segments: [
      { code: "A", label: "Micro-Citadines", singularLabel: "Micro-Citadine" },  // Twingo, Panda
      { code: "B", label: "Citadines", singularLabel: "Citadine" },        // Clio, 208
      { code: "C", label: "Compactes", singularLabel: "Compacte" },        // Golf, 308
      { code: "D", label: "Berlines Familiales", singularLabel: "Berline Familiale" }, // Passat, Model 3
      { code: "E", label: "Grandes Routières", singularLabel: "Grande Routière" }, // Série 5, Classe E
      { code: "F", label: "Limousines", singularLabel: "Limousine" }        // Série 7, Classe S
    ]
  },
  {
    label: "SUV / Crossover",
    gender: "masculine",
    segments: [
      { code: "A", label: "Micro-SUV" },     // Ignis
      { code: "B", label: "SUV Urbains", singularLabel: "SUV Urbain" },   // 2008, Captur
      { code: "C", label: "SUV Compacts", singularLabel: "SUV Compact" },  // 3008, Tiguan
      { code: "D", label: "SUV Familiaux", singularLabel: "SUV Familial" }, // X3, GLC
      { code: "E", label: "Grands SUV", singularLabel: "Grand SUV" }, // X5, Cayenne
      { code: "F", label: "Très Grands SUV", singularLabel: "Très Grand SUV" }   // Range Rover, Bentayga
    ]
  },
  {
    label: "Sport / Coupé / Cab",
    gender: "feminine",
    segments: [
      { code: "SPORT", label: "Sportives Light", singularLabel: "Sportive Light" }, // MX-5, Alpine
      { code: "GT", label: "Grand Tourisme" },     // 911, AMG GT
      { code: "SUPER", label: "Supercars", singularLabel: "Supercar" }        // Ferrari, McLaren
    ]
  },
  {
    label: "Familiale / Van",
    gender: "masculine",
    segments: [
      { code: "B", label: "Ludospaces Urbains", singularLabel: "Ludospace Urbain" },          // Kangoo, Berlingo
      { code: "C", label: "Ludospaces & Monospaces", singularLabel: "Ludospace & Monospace" }, // Scénic, Touran
      { code: "D", label: "Vans Familiaux", singularLabel: "Van Familial" },   // Espace, Sharan
      { code: "E", label: "Grands Vans & Navettes", singularLabel: "Grand Van & Navette" }  // Classe V, Multivan
    ]
  },
  {
    label: "Utilitaire / Pickup",
    gender: "masculine",
    segments: [
      { code: "C", label: "Compact / City" },    // Kangoo, Caddy
      { code: "D", label: "Moyen / 1 Tonne" },     // Ranger, Hilux, Amarok, Trafic
      { code: "E", label: "Grand / Full Size" }    // F-150, RAM, Crafter
    ]
  }
];

export const SEARCH_PLACEHOLDERS = [
  "Trouvez le score de n'importe quel véhicule...",
  "Ex : Porsche 911, Tesla Model Y, Peugeot 3008...",
  "Recherchez une marque ou un modèle...",
];
