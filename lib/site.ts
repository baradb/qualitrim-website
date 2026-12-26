// Central site data. Edit here to update contact details, services, projects.
// PLACEHOLDER values are marked; replace them with real details.

export const site = {
  name: "Qualitrim Carpentry",
  legalName: "Qualitrim Carpentry Inc.",
  tagline: "Trim & finish carpentry for Toronto & the GTA",
  phone: "647-707-1022",
  phoneHref: "tel:+16477071022",
  email: "qualitrim.ca@gmail.com",
  serviceArea: "Toronto & the Greater Toronto Area",
  instagram: "https://www.instagram.com/qualitrim/",
  instagramHandle: "@qualitrim",
  // PLACEHOLDER: paste a Formspree ("https://formspree.io/f/xxxx") or Netlify
  // endpoint. Empty string = the quote form shows a demo confirmation only.
  quoteFormEndpoint: "https://formspree.io/f/mqpbwbqy",
} as const;

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  detail: string;
  profile: 1 | 2 | 3;
};

export const services: Service[] = [
  { slug: "paneling-wainscoting", title: "Wall paneling & wainscoting", blurb: "Panelled walls, feature walls, and wainscoting sized to the room, not to a kit.", detail: "Flat-stock, shaker, raised, and board-and-batten, measured and fit to the space.", profile: 1 },
  { slug: "doors", title: "Doors, prepped, installed & trimmed", blurb: "Custom and standard doors prepared, hung, cased, and finished.", detail: "We prep the door, install it, and trim it out so it swings true and finishes clean.", profile: 2 },
  { slug: "window-trim", title: "Window & casing trim", blurb: "Window casings, jambs, and sills with tight joints and a finished edge.", detail: "Craftsman, colonial, or square-stock casings to match the house.", profile: 3 },
  { slug: "crown-base", title: "Crown, base & molding", blurb: "Crown, baseboard, shoe molding, and molding panels with a clean line around the room.", detail: "Coped inside corners, mitred outside corners, no caulk standing in for a cut.", profile: 2 },
  { slug: "built-ins-cabinetry", title: "Built-ins & cabinetry", blurb: "Built-in cabinets, mantels, and general carpentry and cabinetry made to measure.", detail: "Cabinetry surrounds and one-off pieces drawn to fit the space.", profile: 1 },
  { slug: "closets-shelving", title: "Closets, shelving & storage", blurb: "Custom closets, shelving, and storage designed, built, installed, and repaired.", detail: "Closet design and construction, plus shelving and storage repair.", profile: 3 },
  { slug: "stairs", title: "Stair trim", blurb: "Stair trim, skirt boards, and railing details finished to match the room.", detail: "Skirts, risers, and newel details integrated with the rest of the trim.", profile: 3 },
  { slug: "ceilings-beams", title: "Wood ceilings & beams", blurb: "Coffered ceilings, plank ceilings, and decorative beams.", detail: "Wood ceiling detail and beam work built and finished on site.", profile: 1 },
];

export type Project = {
  slug: string;
  title: string;
  category: "Paneling" | "Wainscoting" | "Trim" | "Built-ins";
  location: string;
  summary: string;
  ratio: string;
};

export const projectCategories = ["All", "Paneling", "Wainscoting", "Trim", "Built-ins"] as const;

// PLACEHOLDER projects: replace titles, locations, and photos with real work.
export const projects: Project[] = [
  { slug: "p1", title: "Panelled dining room", category: "Paneling", location: "Toronto, ON", summary: "Full-height shaker paneling with an integrated shelf line.", ratio: "4 / 3" },
  { slug: "p2", title: "Stair-hall wainscoting", category: "Wainscoting", location: "Oakville, ON", summary: "Recessed-panel wainscoting carried up a turning staircase.", ratio: "3 / 4" },
  { slug: "p3", title: "Craftsman window casings", category: "Trim", location: "Mississauga, ON", summary: "Square-stock casings and stools across a main floor.", ratio: "4 / 3" },
  { slug: "p4", title: "Living-room built-ins", category: "Built-ins", location: "Vaughan, ON", summary: "Flanking built-ins with a panelled back and crown return.", ratio: "4 / 3" },
  { slug: "p5", title: "Board-and-batten entry", category: "Paneling", location: "Markham, ON", summary: "Board-and-batten feature wall with a bench and hooks.", ratio: "3 / 4" },
  { slug: "p6", title: "Primary-suite trim package", category: "Trim", location: "Richmond Hill, ON", summary: "Crown, base, and casing package through a renovated suite.", ratio: "4 / 3" },
  { slug: "p7", title: "Panelled home office", category: "Paneling", location: "Toronto, ON", summary: "Grid paneling behind a built-in desk and shelving.", ratio: "4 / 3" },
  { slug: "p8", title: "Mudroom lockers", category: "Built-ins", location: "Burlington, ON", summary: "Custom lockers with beadboard backs and a shiplap ceiling.", ratio: "3 / 4" },
  { slug: "p9", title: "Dining wainscoting", category: "Wainscoting", location: "Etobicoke, ON", summary: "Raised-panel wainscoting with a plate-rail cap.", ratio: "4 / 3" },
];
