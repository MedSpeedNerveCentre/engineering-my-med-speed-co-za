export const SPECIALTIES = [
  "General Practice",
  "Cardiology",
  "Paediatrics",
  "Mental Health",
  "Dentistry",
  "Physiotherapy",
  "Pharmacy",
  "Diagnostics",
  "Allied Health",
  "Women's Health",
];

export const PROVINCES = [
  "Gauteng",
  "Western Cape",
  "KwaZulu-Natal",
  "Eastern Cape",
  "Free State",
  "Limpopo",
  "Mpumalanga",
  "North West",
  "Northern Cape",
];

export const ACCESS_ROLES = [
  { value: "individual", label: "Individual" },
  { value: "clinician", label: "Clinician" },
  { value: "organisation", label: "Organisation" },
  { value: "partner", label: "Partner" },
];

export const ECOSYSTEM_MODULES = [
  {
    id: "directory",
    name: "Healthcare E-Directory",
    iconKey: "directory",
    status: "preview",
    statusLabel: "Open in private preview",
    summary: "A curated directory of clinicians, practices and services across the network.",
    detail:
      "The first module opening beyond the team. Browsing is open to invited preview users; every profile is reviewed by the MedSpeed team and contact happens through an introduction request.",
    bullets: [
      "Search by specialty, city and province",
      "Reviewed profiles, no self-publishing",
      "Introductions handled by the team",
    ],
    to: "/directory",
    cta: "Open the directory",
  },
  {
    id: "coach",
    name: "AI Coach",
    iconKey: "coach",
    status: "private",
    statusLabel: "Private · not open",
    summary: "Guided care conversations and follow-through, held inside your own record.",
    detail:
      "In active development behind the preview. Invitation-only pilots, private by default, and no public posting or feed of any kind.",
    bullets: ["Invitation-only pilots", "Private by default", "Opens after the directory"],
    to: null,
  },
  {
    id: "go",
    name: "MedSpeedGO",
    iconKey: "go",
    status: "future",
    statusLabel: "Private · future",
    summary: "Care on the move: visits, logistics and response in the field.",
    detail:
      "Planned for a later phase of the ecosystem. Not available in this preview and not accepting requests yet.",
    bullets: ["Future release phase", "Field and mobile workflows", "Not accepting requests yet"],
    to: null,
  },
];