/** Recovered Odyssey 9 record. Written as the vault holds it. */

export const DESK_LINE =
  "Odyssey 9 is lost. Case Baker is the only name on the survivor roll. The other four are still listed missing or dead.";

export type Dossier = {
  id: string;
  name: string;
  callsign: string;
  image: string;
  rank: string;
  duty: string;
  status: string;
  record: string;
  lastTransmission: string;
  notes: string[];
};

export const DOSSIERS: Dossier[] = [
  {
    id: "speed",
    name: "Darren Jason Watkins Jr.",
    callsign: "IShowSpeed",
    image: "/crew/ishowspeed.jpg",
    rank: "Commander",
    duty: "Odyssey 9, flight command",
    status: "Killed, 27 August 2011",
    record:
      "Watkins took the ship off the Jupiter trajectory when the ice on Europa started moving. On the night of the boarding he ordered the evacuation. He is the first man the Keys take. The wreck photos still filed under Jupiter show a suit with his name tape in a vent. No body was ever returned.",
    lastTransmission: "They’re in the vents. Everybody off this deck.",
    notes: [
      "One Europa survey says he went back into the ship after Baker reached the backup craft.",
      "A lunar listening post logged a voice like his in 2014. The desk does not count that as survival.",
      "Callsigns on the portrait: Darren, Watkins Jr., Speed.",
    ],
  },
  {
    id: "caseoh",
    name: "Case Dylan Baker",
    callsign: "CaseOh",
    image: "/crew/caseoh.jpg",
    rank: "Gunner",
    duty: "Odyssey 9, arms and the escape pod",
    status: "Sole survivor",
    record:
      "Baker is the name the casualty roll sends home. He takes the gun Joe shouts for, fires, calls a reload, and reaches the pod as Odyssey 9 goes into Jupiter. Recovery hears a second set of life signs in that pod and then loses the track for eleven days. When he is found he will not say what rode back with him. Project Phaethon is built around the fact that he is alive and the others are not.",
    lastTransmission: "I got the gun. Reloading.",
    notes: [
      "Cabin copy: he holds the line and bleeds out before the hatch seals. That copy is stamped damaged.",
      "Pod copy: the pod launches and vanishes. Missing, presumed dead. Contradicts the roll.",
      "A late file in his voice says only “I’m still out here.” The voice print is not clean.",
      "Also filed as Case, Case-O, and Queso.",
    ],
  },
  {
    id: "kreek",
    name: "Forrest Tucker Waldron",
    callsign: "KreekCraft",
    image: "/crew/kreekcraft.jpg",
    rank: "Science officer",
    duty: "Odyssey 9, Europa survey",
    status: "Presumed dead, 27 August 2011",
    record:
      "Waldron is the first to write the things under the ice down. On 24 August his log says they move together like they are thinking. Three days later he locks the control room and places the 7:30 call to NASA. The line ends in a scream. Forest and Forrest are the same man. Do not open a second crew file.",
    lastTransmission: "The keys, spelled K-I-E-S. They’re through the lock.",
    notes: [
      "Sealed note, Triple T: something may have killed him and finished the 7:30 call in his voice. Unconfirmed.",
      "A 2018 manifest names a ship Kreek-1 with Waldron in the chair. No launch record supports it.",
      "His suit is among the ones the 2012 Europa party refuses to open.",
    ],
  },
  {
    id: "joe",
    name: "Joe Bartolozzi",
    callsign: "Joe Bart",
    image: "/crew/joebartolozzi.jpg",
    rank: "Engineer",
    duty: "Odyssey 9, systems",
    status: "Missing",
    record:
      "Bartolozzi leaves the engineering bay when Watkins stops answering. The recorder gets one word from him in the dark, then nothing. He is the one who yells for the gun. Baker answers. Bartolozzi does not. The 2012 Europa party and the 2013 probe both come back without a trace of him.",
    lastTransmission: "Hello.",
    notes: [
      "A damaged channel keeps his breathing on the line after the casualty roll has already marked him dead.",
      "The 2167 fragment in this vault is a man using his name. He says he killed everybody. The date on that tape cannot be trusted.",
    ],
  },
  {
    id: "algo",
    name: "Mateo O. Algo",
    callsign: "O. Algo",
    image: "/crew/oalgo.jpg",
    rank: "Payload specialist",
    duty: "Odyssey 9, the thing the Keys already wanted",
    status: "Missing, taken on the ship",
    record:
      "Algo is not a NASA hire in the ordinary sense. The Keys had his name before Odyssey 9 left the ground. He says “o algo” the way other men say “or something,” and the older chase files use that phrase as a tag for him. On 27 August he runs the length of the ship shouting that the keys are taking him. Four-person manifests sometimes drop him. The flight portrait does not.",
    lastTransmission: "The keys are taking me.",
    notes: [
      "Chase files from before the launch show brass keys with faces following him on Earth.",
      "The five-person boarding list is the one that matches the portrait: Algo, Waldron, Watkins, Baker, Bartolozzi.",
    ],
  },
];

export const MISSION_TIMELINE = [
  {
    when: "1965",
    text: "A box with no ship number says only “Help! The keys are chasing me.” It sits in this vault because the voice is the same family as 2011.",
  },
  {
    when: "1977",
    text: "Waldron, no relation confirmed, vanishes off a Uranus pass. A second loss is logged at Saturn in 1980. Both files are stamped with a key.",
  },
  {
    when: "11 Apr 1997",
    text: "Two separate losses on the same date. The covers are burned. The word Kies is cut into one of them.",
  },
  {
    when: "2 Feb 2011",
    text: "Odyssey 9 launches. Crew on the flight portrait: Watkins, Baker, Waldron, Bartolozzi, Mateo O. Algo.",
  },
  {
    when: "5 Jul 2011",
    text: "The ship is near Jupiter. Instruments pick up movement under the ice of Europa. The trajectory is changed.",
  },
  {
    when: "24 Aug 2011",
    text: "Waldron’s log: the shapes under the ice move together like they are thinking.",
  },
  {
    when: "27 Aug 2011",
    text: "Boarding. Watkins dies first. Bartolozzi goes after him. Algo is taken in the corridors. Waldron makes the 7:30 call. Baker reaches the pod. The ship falls.",
  },
  {
    when: "2012",
    text: "A rescue party reaches the Europa wreck. The Keys are still aboard. They do not bring anyone out.",
  },
  {
    when: "2013",
    text: "An uncrewed probe takes samples. It still cannot account for Bartolozzi or Baker.",
  },
  {
    when: "Apr 2016",
    text: "A fishing boat pulls the Odyssey 9 recorder out of the Pacific. This desk opens on that day.",
  },
];

export const RECOVERED_FILES = [
  {
    id: "recorder",
    title: "Flight recorder",
    when: "Recovered Apr 2016",
    where: "Pacific, fishing boat",
    crew: "All five voices, some of them cut short",
    detail:
      "Four minutes from the evacuation. “They’re in the vents.” Joe’s “Hello.” Algo running. The 7:30 call. Baker on the gun. The rest is static and a chant.",
  },
  {
    id: "roll",
    title: "Casualty roll",
    when: "Filed after the pod fix",
    where: "Recovery office",
    crew: "Watkins dead, Waldron dead, Bartolozzi missing, Algo missing, Baker alive",
    detail:
      "This is the working roll. Baker is the only survivor. The desk does not promote any other list above it.",
  },
  {
    id: "cabin",
    title: "Cabin copy",
    when: "27 Aug 2011",
    where: "Damaged plate from the wreck",
    crew: "Baker",
    detail:
      "Says Baker held the Keys in the cabin and bled out. The plate is cracked. Kept because it will not be thrown out, not because it replaces the roll.",
  },
  {
    id: "europa",
    title: "Europa wreck survey",
    when: "2012",
    where: "Rescue party",
    crew: "Bodies not recovered",
    detail:
      "Power was already dead when they boarded. Keys still in the vents. Watkins’s suit is there. Algo’s locker is empty. A sample probe returns in 2013 with the same gap.",
  },
  {
    id: "phaethon",
    title: "Project Phaethon",
    when: "After Baker is confirmed",
    where: "Recovery briefing",
    crew: "Baker, living; four still out there",
    detail:
      "Proposal to go back for the missing. Baker is the witness. He refuses to describe the second life sign in the pod.",
  },
  {
    id: "sc84",
    title: "Manifest SC-84",
    when: "Undated, corrupted",
    where: "Same stack as the recorder",
    crew: "Eight names, three of them not on the portrait",
    detail:
      "Adds Charlie Guzman, Nicholas Stewart, and Cory Williams. Says those three and Baker reach a pod and are listed unknown. The header is scratched. Treat as a bad copy until a second source appears.",
  },
  {
    id: "future",
    title: "Fragment 2167",
    when: "17 Oct 2167, as written",
    where: "Loose tape in the 2016 crate",
    crew: "A voice filed under Joe",
    detail:
      "One sentence: “I killed everybody.” The date is impossible for a tape pulled out of the ocean in 2016. It stays in the drawer anyway.",
  },
];

export const KIES_FORMS = [
  {
    name: "Keys",
    look: "The name on the chase files from before launch. Brass keys with faces. They already knew Algo.",
  },
  {
    name: "Keis",
    look: "The spelling on the casualty roll and the boarding report. Same creatures.",
  },
  {
    name: "Kies",
    look: "Waldron’s spelling in the science log, letter by letter. K-I-E-S. He thought the distinction mattered.",
  },
  {
    name: "In the vents",
    look: "Red, in a swarm, moving as one body. A chant under the alarms. This is what the recorder caught on the 27th.",
  },
  {
    name: "On the wreck",
    look: "The 2012 party describes them one at a time, living brass, hunting whoever is left in a corridor.",
  },
  {
    name: "What they are",
    look: "A xenology note in the crate says they are 29 to 30 million years old and come from a place the note calls planet Keys, four light-years out. They mimic the dead. That note is unsigned.",
  },
];

export const RECORDER_LINES = [
  {
    line: "They move together like they’re thinking.",
    who: "Forrest Waldron, science log",
    source: "24 August 2011, Europa ice",
  },
  {
    line: "They’re in the vents.",
    who: "Darren Watkins, evacuation order",
    source: "27 August 2011, four-minute recording",
  },
  {
    line: "Hello.",
    who: "Joe Bartolozzi",
    source: "After he goes looking for Watkins. Nothing follows.",
  },
  {
    line: "The keys are taking me.",
    who: "Mateo O. Algo",
    source: "Corridor, same night",
  },
  {
    line: "I got the gun. Reloading.",
    who: "Case Baker",
    source: "Last clear words before the pod separates",
  },
  {
    line: "The keys, spelled K-I-E-S.",
    who: "Forrest Waldron",
    source: "Control room, just before the 7:30 call",
  },
  {
    line: "Help! The keys are chasing me!",
    who: "Unidentified",
    source: "1965 box, kept with the 2011 recorder",
  },
  {
    line: "I’m still out here.",
    who: "Filed as Baker",
    source: "Pod channel, voice print dirty",
  },
  {
    line: "I killed everybody.",
    who: "Filed as Bartolozzi",
    source: "Fragment dated 17 October 2167",
  },
];
