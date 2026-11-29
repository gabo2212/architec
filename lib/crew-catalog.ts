export type CrewMember = {
  id: string;
  name: string;
  alias: string;
  role: string;
  status: "CASUALTY" | "MISSING" | "LONE_SURVIVOR" | "UNKNOWN";
  image: string;
};

export type KeyEntity = {
  id: string;
  label: string;
  image: string;
};

/** Lore crew dossiers (Odyssey 9). Images: local `/public/crew/` or remote fallback. */
export const CREW_MEMBERS: CrewMember[] = [
  {
    id: "speed",
    name: "Darren Watkins Jr.",
    alias: "IShowSpeed",
    role: "Commander / Pilot",
    status: "CASUALTY",
    image: "/crew/ishowspeed.jpg",
  },
  {
    id: "caseoh",
    name: "Case Dylan Baker",
    alias: "CaseOh",
    role: "Engineering / Escape Pod",
    status: "LONE_SURVIVOR",
    image: "/crew/caseoh.jpg",
  },
  {
    id: "kreek",
    name: "KreekCraft",
    alias: "KreekCraft",
    role: "Science Comms",
    status: "CASUALTY",
    image: "/crew/kreekcraft.jpg",
  },
  {
    id: "joe",
    name: "Joe Bartolozzi",
    alias: "Joe Bartolozzi",
    role: "Systems Engineer",
    status: "MISSING",
    image: "/crew/joebartolozzi.jpg",
  },
  {
    id: "algo",
    name: "O. Algo",
    alias: "Meximutt",
    role: "Payload Specialist",
    status: "UNKNOWN",
    image: "/crew/oalgo.jpg",
  },
  {
    id: "forrest",
    name: "Forest",
    alias: "Science Officer",
    role: "Europa Survey",
    status: "CASUALTY",
    image: "/crew/forrest.jpg",
  },
];

export const KEY_ENTITIES: KeyEntity[] = [
  {
    id: "key-alpha",
    label: "Keis / Keys (hostile)",
    image: "/crew/key-hostile.svg",
  },
];
