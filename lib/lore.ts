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

export type Standing =
  | "Working record"
  | "No entry"
  | "Disputed"
  | "Other account"
  | "Unverified"
  | "Anomaly";

export const DOSSIERS: Dossier[] = [
  {
    id: "speed",
    name: "Darren Jason Watkins Jr.",
    callsign: "IShowSpeed",
    image: "/crew/ishowspeed.jpg",
    rank: "Commander",
    duty: "Odyssey 9, flight command and communications",
    status: "Presumed dead",
    record:
      "Watkins took the ship off its Jupiter track when the ice on Europa started moving. On the evacuation reel he orders the deck cleared. Several accounts report him lost first. The tape does not establish the order, and no body was returned. A wreck plate shows a suit with his name in a vent. That plate belongs to a different end for the ship, and it is not this roll.",
    lastTransmission: "They’re in the vents. Everybody off this deck.",
    notes: [
      "One Europa survey says he went back into the ship after Baker reached the pod. That survey is the wreck account, not this ledger.",
      "A lunar listening post logged a voice like his in 2014. The desk does not count that as survival.",
      "A cave image is said to resemble him. Identity unverified. It does not reopen the roll.",
      "Callsigns on the portrait: Darren, Watkins Jr., Speed.",
    ],
  },
  {
    id: "caseoh",
    name: "Case Dylan Baker",
    callsign: "CaseOh",
    image: "/crew/caseoh.jpg",
    rank: "Emergency systems",
    duty: "Odyssey 9, the pod and the last attempt to leave",
    status: "Sole credited survivor. Return not dated.",
    record:
      "Baker is the name the survivor roll carries forward. He is reported into the pod as Odyssey 9 is reported lost toward Jupiter. Eleven days later the pod drops off the track. Survival is marked. Arrival is blank. Some editions catch him on the gun: he takes it, fires, and calls a reload. What this roll certifies is the pod, not the gun. A recovery note mentions a second life sign. Nothing else confirms a second passenger, and this desk does not. Project Phaethon names him as a living witness. The proposal disagrees with itself on the year, and it is not proof he came home.",
    lastTransmission: "I got the gun. Reloading.",
    notes: [
      "Cabin copy: he holds the line and bleeds out before the hatch seals. That copy is stamped disputed.",
      "Pod copy: the pod launches and vanishes. Missing, presumed dead. Contradicts the roll.",
      "A later signal in a voice like his says only “I’m still out here.” The print is dirty. It is not in the April 2016 crate, and it may not be him.",
      "Also filed as Case, Case D. Baker, Case-O, and Queso.",
    ],
  },
  {
    id: "kreek",
    name: "Forrest Tucker Waldron",
    callsign: "KreekCraft",
    image: "/crew/kreekcraft.jpg",
    rank: "Science officer",
    duty: "Odyssey 9, Europa survey",
    status: "Presumed dead",
    record:
      "Waldron writes the things under the ice down. On 24 August the notes say they move together. No sample is certified. The evacuation reel is 27 August. The 28th has no reliable page. On 29 August, at 07:30, a voice like his reaches Mission Control. The fragment ends before the crew is accounted for. A recognized voice is not an identification. Forest and Forrest are the same man on this manifest. Do not open a second crew file. Older losses also name a Waldron. This drawer does not decide whether they are relatives, copies, or someone else.",
    lastTransmission: "The keys, spelled K-I-E-S. They’re through the lock.",
    notes: [
      "Sealed note, Triple T: something may have finished the 07:30 call in his voice. Unverified. Not the working conclusion.",
      "A 2018 manifest names a ship Kreek-1 with Waldron in the chair. That file is later than this vault. No launch record supports it.",
      "A 2012 wreck party refuses to open a suit. That party boarded a different account of the ship.",
    ],
  },
  {
    id: "joe",
    name: "Joe Bartolozzi",
    callsign: "Joe Bart",
    image: "/crew/joebartolozzi.jpg",
    rank: "Engineer",
    duty: "Odyssey 9, systems",
    status: "Missing. Disputed sleeve, not a finding.",
    record:
      "Bartolozzi is the engineer on the working manifest. When Watkins stops answering, the bay goes quiet. Some editions catch one word, “Hello,” and a shout for the gun. Baker answers. Bartolozzi does not. His fate stays open. A disputed sleeve alleges he already knew more than the others. The allegation is unsubstantiated and is not entered on the roll.",
    lastTransmission: "Hello.",
    notes: [
      "A damaged channel keeps his breathing on the line after some copies have already marked him dead. Those copies are not the roll.",
      "The 2167 fragment uses his name and says he killed everybody. Chronology failed. It sits in the annex, not in the Pacific crate.",
    ],
  },
  {
    id: "algo",
    name: "Mateo O. Algo",
    callsign: "O. Algo",
    image: "/crew/oalgo.jpg",
    rank: "Mission specialist",
    duty: "Odyssey 9, mission specialist",
    status: "Missing",
    record:
      "Algo is on the five-person portrait. Shorter manifests sometimes drop him. This desk does not. On the evacuation reel he is in the corridors. He says “o algo” the way other men say “or something,” and older chase scraps use that phrase as a tag. An unverified sleeve claims the Keys already had his name, or that he had made some bargain. The evidence is not decisive. The file stays unverified.",
    lastTransmission: "The keys are taking me.",
    notes: [
      "Chase scraps show brass keys with faces. They are not a certified pre-launch record.",
      "The five-person boarding list is the one that matches the portrait: Algo, Waldron, Watkins, Baker, Bartolozzi.",
    ],
  },
];

export const FLIGHT_MANIFEST = [
  {
    id: "O9-01",
    name: "Case Baker",
    role: "Emergency systems",
    status: "Sole credited survivor. The pod departure is reported. His return is blank.",
  },
  {
    id: "O9-02",
    name: "Darren Watkins Jr.",
    role: "Commander, communications",
    status: "Presumed dead. Several accounts name him first. The order is not established.",
  },
  {
    id: "O9-03",
    name: "Forrest Waldron",
    role: "Science officer",
    status: "Presumed dead. Forest and Forrest are one file.",
  },
  {
    id: "O9-04",
    name: "Joseph Bartolozzi",
    role: "Engineer",
    status: "Missing. A disputed sleeve questions him. It is not a finding.",
  },
  {
    id: "O9-05",
    name: "Mateo O. Algo",
    role: "Mission specialist",
    status: "Missing. Prior contact with the Keys is unverified.",
  },
  {
    id: "GND-01",
    name: "Nicholas Stewart",
    role: "Ground flight director",
    status: "Not entered as a passenger. Other accounts put him on a different ship.",
  },
];

export const MISSION_TIMELINE: {
  id: string;
  when: string;
  standing: Standing;
  text: string;
}[] = [
  {
    id: "depart",
    when: "Early 2011",
    standing: "Working record",
    text: "Odyssey 9 departs on a classified expedition. The exact day is withheld. Five names are on the portrait: Watkins, Baker, Waldron, Bartolozzi, Mateo O. Algo. A 2 February launch belongs to another account and is not written here.",
  },
  {
    id: "divert",
    when: "Jul 2011",
    standing: "Working record",
    text: "The mission is turned toward Europa after anomalous readings under the ice. The day is approximate. A dated 5 July arrival, and a 10 July crash, are filed with the wreck account. They are not this entry.",
  },
  {
    id: "ice",
    when: "24 Aug 2011",
    standing: "Working record",
    text: "Waldron’s science notes report coordinated movement beneath the ice. No sample is certified. The office enters it as movement, not as life, and will not use the word intelligence until a second reading exists.",
  },
  {
    id: "evac",
    when: "27 Aug 2011",
    standing: "Working record",
    text: "The evacuation reel, about four minutes. Containment fails. The report places entities inside the ship. The crew can no longer treat the interior as sealed. This reel is not the 07:30 call.",
  },
  {
    id: "gap",
    when: "28 Aug 2011",
    standing: "No entry",
    text: "Nothing reliable sits between the evacuation and the final distress call. The drawer does not invent a page for the gap.",
  },
  {
    id: "final",
    when: "29 Aug 2011, 07:30",
    standing: "Working record",
    text: "A voice like Waldron’s contacts Mission Control. The distress fragment ends without a full account of the crew. Identification is by resemblance. The channel is retained without a firm attribution.",
  },
  {
    id: "loss",
    when: "29 Aug 2011",
    standing: "Working record",
    text: "Baker is reported to have reached an emergency pod. Odyssey 9 is then reported lost toward Jupiter. That is the working fate of the ship. It is not a wreck left intact on Europa.",
  },
  {
    id: "pod",
    when: "9 Sep 2011",
    standing: "Working record",
    text: "The pod ceases to be trackable, eleven days after the 29 August loss. The date is counted from that interval. It is not a separate exhibit. Departure may be marked reported. Arrival stays blank.",
  },
  {
    id: "pacific",
    when: "Apr 2016",
    standing: "Working record",
    text: "Fishermen recover the recorder in the Pacific. No transport capsule came with it. How it returned to Earth is not in the envelope. This desk opens on that day. The crew is still not accounted for.",
  },
];

export const OTHER_LEDGERS: {
  id: string;
  when: string;
  standing: Standing;
  text: string;
}[] = [
  {
    id: "ARCH-65",
    when: "1965",
    standing: "Other account",
    text: "A thin distress recording. Pursuit by Keys. Vessel, place, and speaker are not established. Do not give the voice to the 2011 crew.",
  },
  {
    id: "CREE-CANIS-1C",
    when: "16 Dec 1977",
    standing: "Other account",
    text: "A Uranus expedition. A crash is reported on Cordelia. A Waldron’s fate is uncertain. Relation to the 2011 science officer is not settled.",
  },
  {
    id: "SAT-80",
    when: "3 Oct 1980",
    standing: "Other account",
    text: "Saturn. Debris from the rings. A Waldron disappears. Same caution as the 1977 file. Do not merge the two into one man.",
  },
  {
    id: "KEY-97-A",
    when: "11 Apr 1997",
    standing: "Other account",
    text: "An earlier Keys expedition. That account credits a Baker with survival. It is not a return record for Odyssey 9.",
  },
  {
    id: "SAT-97-B",
    when: "1997",
    standing: "Other account",
    text: "Another mission diverted toward Saturn. A different roster. The day is blank. Do not copy 11 April from the other cover.",
  },
];

export const RECOVERED_FILES: {
  id: string;
  title: string;
  standing: Standing;
  when: string;
  where: string;
  crew: string;
  detail: string;
}[] = [
  {
    id: "FLT-14A-EVAC",
    title: "Evacuation reel",
    standing: "Working record",
    when: "27 Aug 2011",
    where: "Long account, about four minutes",
    crew: "Crew still aboard",
    detail:
      "Containment has failed. Entities are reported in the ship. This is the evacuation recording. It is not the 07:30 distress call. The desk holds it as a reconstruction of the working account, not as an untouched original tape.",
  },
  {
    id: "FLT-14A-FINAL",
    title: "Final distress fragment",
    standing: "Working record",
    when: "29 Aug 2011, 07:30",
    where: "Mission Control channel",
    crew: "A voice resembling Waldron",
    detail:
      "Panic, a report of entities, then the channel breaks down. The fragment does not finish the crew. A recognized voice does not establish who is speaking, or where they are. The black box holds this piece. The evacuation reel is the other recording.",
  },
  {
    id: "SCI-0824",
    title: "Europa science notes",
    standing: "Working record",
    when: "24 Aug 2011",
    where: "Waldron, science office",
    crew: "Forrest Waldron",
    detail:
      "Coordinated movement under the ice. Entered as movement, not as life. No sample. The word intelligence stays out of the summary until a second reading exists.",
  },
  {
    id: "SUR-01",
    title: "Survivor register",
    standing: "Working record",
    when: "After the loss. Return undated.",
    where: "Casualty office",
    crew: "Baker credited. Four unresolved.",
    detail:
      "Baker is the only name carried forward. The other four stay presumed dead or missing. Survival is not a return to Earth. A 2026 signal and homecoming exist only in another branch, and even there the sender’s identity is questioned. They are not exhibits in this 2016 drawer.",
  },
  {
    id: "POD-11",
    title: "Pod tracking",
    standing: "Working record",
    when: "9 Sep 2011, counted",
    where: "Eleven days after 29 August",
    crew: "Baker reported aboard",
    detail:
      "Departure may be marked reported. Arrival stays blank. The track ends. Do not close a crew file on an empty screen. No authenticated landing is attached to this branch.",
  },
  {
    id: "REC-PAC-16",
    title: "Pacific intake",
    standing: "Working record",
    when: "Apr 2016",
    where: "Fishing recovery, Pacific",
    crew: "Recorder only. The crew is not in the net.",
    detail:
      "Housing received. The serial face is unreadable. No transport capsule came with it. The recovery vessel left no transfer record in the envelope.",
  },
  {
    id: "ALT-EUROPA-12",
    title: "Europa wreck expedition",
    standing: "Other account",
    when: "2012, with its own earlier dates",
    where: "Separate crash account",
    crew: "Wreck party. None brought out.",
    detail:
      "In that account Odyssey 9 launches on 2 February 2011, is near Jupiter on 5 July, and crashes on Europa on 10 July. A crewed party reaches the wreck in 2012. The entities are still present. Those dates stay together. They cannot also be the ship that is evacuated on 27 August and lost toward Jupiter on 29 August.",
  },
  {
    id: "ALT-PROBE-13",
    title: "Sampling probe",
    standing: "Other account",
    when: "2013",
    where: "Same Europa-crash account",
    crew: "Bartolozzi and Baker still unaccounted, in that account",
    detail:
      "A robotic sampling follows the 2012 party. It does not close the Odyssey 9 roll, and it does not prove this ship is sitting on the ice.",
  },
  {
    id: "PHA-01",
    title: "Project Phaethon",
    standing: "Disputed",
    when: "2014 / 2015",
    where: "Rescue briefing",
    crew: "Names Baker as a survivor",
    detail:
      "A proposal to go back. The year on the cover does not match the year in the index. Treating him as alive is not proof he came home. No launch is confirmed. No second passenger is on this plate.",
  },
  {
    id: "ALT-CABIN-01",
    title: "Cabin copy",
    standing: "Disputed",
    when: "Date uncertain",
    where: "Competing outcome",
    crew: "Baker",
    detail:
      "In this telling Baker does not leave the ship alive. It competes with the pod report. It does not replace the survivor register.",
  },
  {
    id: "ALT-SC84",
    title: "Manifest SC-84",
    standing: "Other account",
    when: "2011 variant",
    where: "Another vessel",
    crew: "Eight names. Not a correction of the five.",
    detail:
      "Eight names: the five on the portrait, plus Charlie Guzman, Nicholas Stewart, and Cory Williams. A secondary note puts Baker, Guzman, and Stewart in a pod, fates unresolved. Williams is on the crew list, not confirmed in that pod. Until the vessel is established, none of the extra names enter the Odyssey 9 casualty roll.",
  },
  {
    id: "XENO-KEI",
    title: "Entity observations",
    standing: "Unverified",
    when: "Undated",
    where: "Mixed reports",
    crew: "Keys, Keis, Kies. One register.",
    detail:
      "Hostile key-like beings are tied to the loss. Spelling changes are aliases, not new species. The audio does not settle a body. Vocal imitation is reported. A physical duplicate is a separate claim.",
  },
  {
    id: "XENO-TTT",
    title: "Single-entity note",
    standing: "Unverified",
    when: "Undated",
    where: "Triple T file",
    crew: "Unattributed",
    detail:
      "One impersonating entity instead of a swarm. The 07:30 voice may not be Waldron. Filed as a question. It is not the working conclusion.",
  },
  {
    id: "FTR-2167",
    title: "Fragment 2167",
    standing: "Anomaly",
    when: "17 Oct 2167, or the day is redacted",
    where: "External annex",
    crew: "A voice using Joe’s name",
    detail:
      "Chronology validation failed. Another version of Joe, in one telling, claims the deaths. The year has not been accepted as a date of acquisition. The tape was not pulled out of the Pacific in 2016. Cause of the impossible stamp is unknown. It stays in the annex.",
  },
];

export const KIES_FORMS = [
  {
    name: "One register",
    look: "Keys, Keis, and Kies are aliases on the same file. A change of spelling does not identify a second organism.",
  },
  {
    name: "What the audio shows",
    look: "A chant, and speech that copies the crew. Whether any of it is a message is unresolved. The sound does not settle what they look like.",
  },
  {
    name: "What the plates show",
    look: "Some plates draw a red swarm. Others draw brass or gold keys, sometimes with faces. Both stay in the drawer. The tape alone certifies neither picture.",
  },
  {
    name: "How they got in",
    look: "The evacuation reel reports them in compartments and vents. The 24 August notes report coordinated movement under the ice. A single mind behind that movement is unverified. The way in is not settled.",
  },
  {
    name: "Copies",
    look: "A copied voice and a copied body are different claims. Keep them apart. The 07:30 voice resembling Waldron is not, by itself, proof of either.",
  },
  {
    name: "Age and origin",
    look: "An unsigned note guesses twenty-nine to thirty million years, and a world it calls planet Keys, about four light-years out. No dating method is attached. Other notes put them on Europa or another Jovian moon. None of this is a finding. A late file adds a related type called LOKS. It is not required for this incident. Triple T, one impersonator instead of a swarm, remains unverified.",
  },
];

export const RECORDER_LINES = [
  {
    line: "They move together like they’re thinking.",
    who: "Forrest Waldron, science notes",
    source: "24 August 2011. Movement under the ice. No sample attached.",
  },
  {
    line: "They’re in the vents.",
    who: "Darren Watkins, evacuation order",
    source: "27 August 2011. Evacuation reel. Not the 07:30 fragment.",
  },
  {
    line: "Hello.",
    who: "Joe Bartolozzi",
    source: "Heard on some editions of the reel. Not on every tape.",
  },
  {
    line: "The keys are taking me.",
    who: "Mateo O. Algo",
    source: "Evacuation reel, corridor. What he knew before that is unverified.",
  },
  {
    line: "I got the gun. Reloading.",
    who: "Case Baker",
    source: "Some editions, as he makes for the pod. The working record certifies the pod.",
  },
  {
    line: "The keys, spelled K-I-E-S.",
    who: "Forrest Waldron",
    source: "Science notes. A spelling, not a second creature.",
  },
  {
    line: "Help! The keys are chasing me!",
    who: "Unidentified",
    source: "1965. Ship and speaker unknown. Not tied to this crew.",
  },
  {
    line: "I’m still out here.",
    who: "Filed under Baker. Identity open.",
    source: "A later signal. Not in the April 2016 crate. The voice print is not clean.",
  },
  {
    line: "I killed everybody.",
    who: "A voice using Bartolozzi’s name",
    source: "Annex. Dated 17 October 2167, or the day is redacted. Not recovered in 2016.",
  },
];
