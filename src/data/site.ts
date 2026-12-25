// Central site data. Owner edits this file to update most of the site.
// PLACEHOLDER values are marked; replace them with real details.

export const site = {
  name: "Qualitrim Carpentry",
  legalName: "Qualitrim Carpentry Inc.",
  tagline: "Trim & finish carpentry for Toronto & the GTA",
  // PLACEHOLDER — replace with real contact details.
  phone: "(000) 000-0000",
  email: "hello@qualitrim.example",
  serviceArea: "Toronto & the Greater Toronto Area",
  instagram: "https://www.instagram.com/qualitrim/",
  instagramHandle: "@qualitrim",
  // PLACEHOLDER — paste the form endpoint from Formspree/Netlify/etc.
  // e.g. "https://formspree.io/f/xxxxxxxx". Empty string = form shows a notice.
  quoteFormEndpoint: "",
};

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  // one-line scope detail shown on the services page
  detail: string;
  profile: 1 | 2 | 3;
};

// Services confirmed from the Instagram bio. Copy is PLACEHOLDER — refine.
export const services: Service[] = [
  {
    slug: "wall-paneling",
    title: "Wall paneling",
    blurb: "Panelled walls and feature walls that turn a flat room into a finished one.",
    detail: "Flat-stock, shaker, and board-and-batten paneling, measured and fit to the room.",
    profile: 1,
  },
  {
    slug: "wainscoting",
    title: "Wainscoting",
    blurb: "Raised and recessed wainscoting sized to the room, not to a kit.",
    detail: "Chair-rail height set to the space; mitres and returns cut clean.",
    profile: 2,
  },
  {
    slug: "door-window-trim",
    title: "Door & window trim",
    blurb: "Casings, jambs, and sills with tight joints and a finished edge.",
    detail: "Craftsman, colonial, or square-stock casings to match the house.",
    profile: 3,
  },
  {
    slug: "custom-carpentry",
    title: "Custom carpentry",
    blurb: "Built-ins, mantels, and millwork made to measure for the space.",
    detail: "Shelving, cabinetry surrounds, and one-off pieces drawn to fit.",
    profile: 1,
  },
  {
    slug: "crown-base",
    title: "Crown & baseboard",
    blurb: "Crown moulding and baseboard that carry a clean line around the room.",
    detail: "Coped inside corners, mitred outside corners, no caulk standing in for a cut.",
    profile: 2,
  },
  {
    slug: "stairs-railings",
    title: "Stairs & railings",
    blurb: "Stair trim, skirt boards, and railing details finished to match.",
    detail: "Skirts, risers, and newel details integrated with the rest of the trim.",
    profile: 3,
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string; // matches a filter
  location: string;
  summary: string;
  ratio: string;
};

// PLACEHOLDER projects — replace titles, locations, and photos with real work.
export const projectCategories = [
  "All",
  "Paneling",
  "Wainscoting",
  "Trim",
  "Built-ins",
];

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
