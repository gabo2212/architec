import type { InMemoryRequestRepository } from "./adapters/in-memory-request-repository";
import type { ServiceRequestProps } from "@/src/domain/service-request";

/** Intake opened the week the fishing boat landed the recorder. */
const SEEDED: ServiceRequestProps[] = [
  {
    id: "REQ-1004",
    title: "Early 2011 departure, date withheld",
    description:
      "Working record. Odyssey 9 leaves on a classified expedition in early 2011. The exact day is withheld from this ledger and is not to be filled in from another cover. Five names stand on the composite flight manifest: Case Baker, Darren Watkins Jr., Forrest Waldron, Joseph Bartolozzi, and Mateo O. Algo. Nicholas Stewart is ground flight director, GND-01. He is not a passenger on this ship and is not entered on the casualty roll. A 2 February launch belongs with the Europa wreck papers. Leave it on that jacket.",
    category: "GENERAL_INQUIRY",
    requesterId: "employee-1",
    status: "NEW",
    assignedAgentId: null,
    internalNotes: [],
    createdAt: "2016-04-18T16:05:00.000Z",
    updatedAt: "2016-04-18T16:05:00.000Z",
  },
  {
    id: "REQ-1016",
    title: "July diversion, day approximate",
    description:
      "Working record. Sometime in July 2011 the mission is turned toward Europa after anomalous readings under the ice. The day is approximate. Do not write 5 July as an arrival, and do not write 10 July as a crash, on this file. Those dates travel with the wreck papers and stay labeled as that other account. The working voyage continues into August. Waldron’s ice notes are the next dated page, not a landing.",
    category: "ARCHIVE_DISCREPANCY",
    requesterId: "employee-1",
    status: "ASSIGNED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-july",
        authorId: "agent-17",
        body: "Hale. The July line is a diversion, not a landing. The 5 July and 10 July stamps were left on the wreck jacket, where that whole chronology belongs.",
        createdAt: "2016-04-19T10:20:00.000Z",
      },
    ],
    createdAt: "2016-04-18T17:00:00.000Z",
    updatedAt: "2016-04-19T10:20:00.000Z",
  },
  {
    id: "REQ-1028",
    title: "SCI-0824, Waldron’s ice notes",
    description:
      "Working record. 24 August 2011. Forrest Waldron’s science notes report coordinated movement among unidentified forms beneath the ice of Europa. No sample is certified. The science office has entered the observations under movement, not life, and has asked that the word intelligence stay out of the summary until a second reading exists. Forest and Forrest are one man on this manifest. Do not open a second crew file. Older losses also name a Waldron. This drawer does not decide whether those are relatives, copies, or someone else.",
    category: "BLACK_BOX_ACCESS",
    requesterId: "employee-1",
    status: "IN_PROGRESS",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-ice",
        authorId: "agent-17",
        body: "Classification request held. Movement stands. A designation would need a sample, and there is none in the envelope.",
        createdAt: "2016-04-20T11:15:00.000Z",
      },
    ],
    createdAt: "2016-04-18T18:10:00.000Z",
    updatedAt: "2016-04-20T11:15:00.000Z",
  },
  {
    id: "REQ-1042",
    title: "FLT-14A-EVAC, the 27 August reel",
    description:
      "Working record. 27 August 2011. The evacuation recording is its own tape, about four minutes. Containment has failed. Entities are reported inside the ship, in compartments and in the vents. The crew can no longer treat the interior as sealed. Watkins orders the deck cleared. On some editions Bartolozzi says hello, Algo is in the corridor, and Baker is heard with the gun as he makes for the pod. A line on one edition is not audible on every tape. This reel is not the 07:30 distress call. Do not merge them, and do not move the 07:30 call onto 27 August. The desk holds this as a reconstruction of the working account, not as an untouched original.",
    category: "BLACK_BOX_ACCESS",
    requesterId: "employee-1",
    status: "ASSIGNED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-evac",
        authorId: "agent-17",
        body: "Two recordings. The evacuation reel stays 27 August. The distress fragment stays 29 August, 07:30. Hale will not splice them to cover the blank day between.",
        createdAt: "2016-04-19T14:40:00.000Z",
      },
    ],
    createdAt: "2016-04-18T19:00:00.000Z",
    updatedAt: "2016-04-19T14:40:00.000Z",
  },
  {
    id: "REQ-1046",
    title: "28 August, no page",
    description:
      "Gap. Nothing reliable has been established for 28 August 2011, the interval between the evacuation reel and the final distress call. The drawer does not invent a page for it. No order of deaths, no suit, and no locker is to be written into that blank to make the two tapes meet. The date stays empty. The next working entry is the 07:30 call on 29 August.",
    category: "GENERAL_INQUIRY",
    requesterId: "employee-1",
    status: "NEW",
    assignedAgentId: null,
    internalNotes: [],
    createdAt: "2016-04-19T08:30:00.000Z",
    updatedAt: "2016-04-19T08:30:00.000Z",
  },
  {
    id: "REQ-1071",
    title: "FLT-14A-FINAL, 07:30 on 29 August",
    description:
      "Working record. 29 August 2011, 07:30. A voice like Forrest Waldron’s reaches Mission Control. The distress fragment reports entities, then the channel breaks down. It does not finish an account of the crew. Identification is by resemblance only. A recognized voice does not establish the identity, the location, or the condition of the speaker. The final channel is retained without a firm attribution. A sealed question asks whether something else finished the call in his voice. That question is not the working conclusion, and it does not move this fragment onto 27 August.",
    category: "COMMS_INCIDENT",
    requesterId: "employee-1",
    status: "RESOLVED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-cvr",
        authorId: "agent-17",
        body: "Voice identification notice posted. Resemblance only. The single-entity question stays in its own sleeve and does not rewrite this channel.",
        createdAt: "2016-04-23T09:10:00.000Z",
      },
    ],
    createdAt: "2016-04-22T12:00:00.000Z",
    updatedAt: "2016-04-23T09:10:00.000Z",
  },
  {
    id: "REQ-1088",
    title: "Pod departure, ship lost toward Jupiter",
    description:
      "Working record. 29 August 2011. Case Baker is reported to have reached an emergency pod. Odyssey 9 is subsequently reported lost toward Jupiter. That is the working fate of the vessel. It is not a wreck left intact on the ice of Europa, and it is not a survey of the same hull as the 2012 wreck party. Survival on the roll is this pod departure. It is not an arrival on Earth, and it is not a dated return. The five-person manifest stands. Nicholas Stewart remains ground.",
    category: "HARDWARE_VAULT",
    requesterId: "employee-1",
    status: "IN_PROGRESS",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-loss",
        authorId: "agent-17",
        body: "Ship fate filed as a reported loss toward Jupiter. Hale did not borrow the Europa wreck jacket as a survey of this hull.",
        createdAt: "2016-04-21T16:45:00.000Z",
      },
    ],
    createdAt: "2016-04-19T13:00:00.000Z",
    updatedAt: "2016-04-21T16:45:00.000Z",
  },
  {
    id: "REQ-1092",
    title: "POD-11, track ends 9 September",
    description:
      "Working record. The pod ceases to be trackable on 9 September 2011, eleven days after the 29 August loss. The date is counted from that interval. It is not a separately dated exhibit and it is not an authenticated landing. Departure may be marked reported. Arrival must remain blank. Do not close Baker’s crew file because the tracking screen is empty. His return, if any, is still undated. The Pacific recorder, recovered in April 2016, does not supply the missing track.",
    category: "LONE_SURVIVOR_REVIEW",
    requesterId: "employee-1",
    status: "ASSIGNED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-pod",
        authorId: "agent-17",
        body: "Status correction. Departure can read reported. Arrival stays blank. Hale has not closed the crew file on an empty screen.",
        createdAt: "2016-04-20T09:05:00.000Z",
      },
    ],
    createdAt: "2016-04-19T15:20:00.000Z",
    updatedAt: "2016-04-20T09:05:00.000Z",
  },
  {
    id: "REQ-1055",
    title: "SUR-01, Baker on the survivor roll",
    description:
      "Working register. Case Baker, also filed as Case D. Baker and Case Dylan Baker, is the only name carried forward. On this desk he is emergency systems: the last attempt to leave. Darren Watkins Jr. commanded. Forrest Waldron kept the science log. Joseph Bartolozzi was engineer. Mateo O. Algo is mission specialist. Those four stay presumed dead or missing. Nicholas Stewart is not a sixth passenger. Baker’s return is a separate question from his survival. The recovered recording does not date a homecoming or name the means. A second life sign is mentioned on a loose note and is not confirmed. This desk does not add a second passenger.",
    category: "LONE_SURVIVOR_REVIEW",
    requesterId: "employee-1",
    status: "IN_PROGRESS",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-2",
        authorId: "agent-17",
        body: "Roll stands. Survival is marked. Return is blank. Phaethon names him as a witness on its own jacket. That proposal is not proof he came home, and it is not this file.",
        createdAt: "2016-04-20T15:00:00.000Z",
      },
    ],
    createdAt: "2016-04-18T18:00:00.000Z",
    updatedAt: "2016-04-20T15:00:00.000Z",
  },
  {
    id: "REQ-0991",
    title: "REC-PAC-16, Pacific intake sealed",
    description:
      "Working record. April 2016. Fishermen recover the recorder in the Pacific. Housing received. The serial face is unreadable. No transport capsule came with it. The recovery vessel left no transfer record in the envelope. How the box returned to Earth is unexplained. The crew is not in the net. The 1965 distress box is another ledger: vessel, place, and speaker are not established, and that voice is not given to this crew. This intake is closed. Closing it does not close the casualty roll.",
    category: "HARDWARE_VAULT",
    requesterId: "employee-1",
    status: "CLOSED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-3",
        authorId: "supervisor-3",
        body: "Cole. Intake sealed. The annex keeps the 2167 stamp as written. Nobody is to file that fragment as a 2016 recovery, and nobody is to pull it into this crate.",
        createdAt: "2016-04-25T16:00:00.000Z",
      },
    ],
    createdAt: "2016-04-18T10:00:00.000Z",
    updatedAt: "2016-04-25T16:00:00.000Z",
  },
  {
    id: "REQ-1048",
    title: "Other account — manifest SC-84",
    description:
      "Kept as its own account. SC-84 is another vessel, not a corrected Odyssey 9 manifest. Eight names appear on that list: the five on the portrait, plus Charlie Guzman, Nicholas Stewart, and Cory Williams. A secondary note on that account puts Baker, Guzman, and Stewart in a pod, fates unresolved. Williams is on the crew list. He is not confirmed in the pod. Stewart’s name on SC-84 does not put him aboard Odyssey 9. Until the originating vessel is established, none of the additional names enters the casualty roll. Five names remain the working manifest. Stewart remains ground on this desk.",
    category: "ARCHIVE_DISCREPANCY",
    requesterId: "employee-1",
    status: "ASSIGNED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-1",
        authorId: "agent-17",
        body: "Manifest conflict posted. Eight names on the annex, five on the flight register. Hale has not copied Stewart, Guzman, or Williams onto the Odyssey 9 roll.",
        createdAt: "2016-04-19T11:00:00.000Z",
      },
    ],
    createdAt: "2016-04-19T09:00:00.000Z",
    updatedAt: "2016-04-19T11:00:00.000Z",
  },
  {
    id: "REQ-1112",
    title: "Other account — Europa wreck papers",
    description:
      "Kept as its own account. ALT-EUROPA-12 and ALT-PROBE-13 stay together, and they stay off the working chronology. In that telling Odyssey 9 launches on 2 February 2011, is near Jupiter on 5 July, and crashes on Europa on 10 July. A crewed party reaches the wreck in 2012 and reports the entities still present. A robotic sampling follows in 2013. In that investigation Bartolozzi and Baker remain unaccounted for. Those pages cannot also be the ship that is evacuated on 27 August and reported lost toward Jupiter on 29 August. Do not merge the wreck survey into the working fate of this hull.",
    category: "ARCHIVE_DISCREPANCY",
    requesterId: "employee-1",
    status: "NEW",
    assignedAgentId: null,
    internalNotes: [],
    createdAt: "2016-04-21T09:40:00.000Z",
    updatedAt: "2016-04-21T09:40:00.000Z",
  },
  {
    id: "REQ-1118",
    title: "Disputed — Project Phaethon",
    description:
      "Kept as its own account. PHA-01 is a rescue proposal, not a completed voyage. The cover says 2014. The index says 2015. The year disagrees with itself. The paper treats Baker as a survivor and asks for another expedition. That assumption is not independent proof he returned, and it is not a landing record for the pod. No launch is confirmed. No second passenger is on this plate. Do not report the rescue as flown. Do not invent a mission date to settle the two years.",
    category: "LONE_SURVIVOR_REVIEW",
    requesterId: "employee-1",
    status: "IN_PROGRESS",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-pha",
        authorId: "agent-17",
        body: "Both years left on the jacket, 2014 and 2015. Hale will not pick one, and will not mark a launch the paper does not show.",
        createdAt: "2016-04-22T18:20:00.000Z",
      },
    ],
    createdAt: "2016-04-21T14:00:00.000Z",
    updatedAt: "2016-04-22T18:20:00.000Z",
  },
  {
    id: "REQ-1124",
    title: "Anomaly — fragment 2167",
    description:
      "Kept as its own account. FTR-2167 failed chronology. One copy shows 17 October 2167. Another redacts the month and day. A voice using Joseph Bartolozzi’s name, in one telling, claims the deaths. That is another version of Joe, not a finding about the 2011 engineer, and it does not settle his loyalty or his fate on Odyssey 9. No supported bridge makes this the continuation of FLT 14A. The tape was not pulled from the Pacific in 2016. It stays in the external annex. The displayed year has not been accepted as a date of acquisition. The cause of the stamp is unknown.",
    category: "ARCHIVE_DISCREPANCY",
    requesterId: "employee-1",
    status: "RESOLVED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-2167",
        authorId: "agent-17",
        body: "Annex only. The fragment is contained outside the 2016 crate. Cole has not sealed this jacket. The sealed file is the Pacific intake.",
        createdAt: "2016-04-24T13:30:00.000Z",
      },
    ],
    createdAt: "2016-04-23T11:00:00.000Z",
    updatedAt: "2016-04-24T13:30:00.000Z",
  },
  {
    id: "REQ-1130",
    title: "Disputed — cabin copy",
    description:
      "Kept as its own account. ALT-CABIN-01. The date is uncertain. In this telling Baker does not leave the ship alive. It competes with the pod report and with the survivor register. It does not replace either. A missing-pod report, a sole-survivor return, and a much later transmission are other outcomes. None of them is three confirmed events in his life, and the later signal is not an exhibit in this April 2016 drawer. The working roll still credits survival and leaves the return blank.",
    category: "LONE_SURVIVOR_REVIEW",
    requesterId: "employee-1",
    status: "RESOLVED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-cabin",
        authorId: "agent-17",
        body: "Cabin copy kept in the disputed drawer. It was not allowed to strike Baker from the survivor roll or to fill the blank arrival.",
        createdAt: "2016-04-24T17:10:00.000Z",
      },
    ],
    createdAt: "2016-04-22T08:15:00.000Z",
    updatedAt: "2016-04-24T17:10:00.000Z",
  },
  {
    id: "REQ-1060",
    title: "One register for the Keys",
    description:
      "Keys, Keis, and Kies are aliases on one register. A change of spelling is not a second organism. Hostile key-like beings are tied to the loss. The 24 August notes report coordinated movement under the ice. The 27 August reel reports them inside the ship. The way in is not settled. Some plates draw a red swarm. Others draw brass or gold keys. The audio does not choose a body. A copied voice and a copied body are different claims and stay apart. An unsigned note guesses an age of twenty-nine to thirty million years and a world it calls planet Keys. No dating method is attached. That note is not a finding. An unverified sleeve says Algo already knew the name. A disputed sleeve alleges Bartolozzi knew more than the others. Neither allegation is entered on the roll.",
    category: "KEY_CONTAINMENT",
    requesterId: "employee-1",
    status: "NEW",
    assignedAgentId: null,
    internalNotes: [],
    createdAt: "2016-04-21T08:00:00.000Z",
    updatedAt: "2016-04-21T08:00:00.000Z",
  },
  {
    id: "REQ-1104",
    title: "Hull vent acoustic spike — Bay 2",
    description:
      "Opened by the night watch, not by Reeves. After the Pacific crate came in, the Bay 2 vent microphone logged a key signature. The evacuation reel already reports entities in vents and interior compartments. This intake does not amend that reel, does not certify a sample for the 24 August notes, and does not choose a body for the register. Analysts and the supervisor can read this file. The clerk’s terminal cannot. Do not copy the spike onto Reeves’s desk.",
    category: "KEY_CONTAINMENT",
    requesterId: "officer-4",
    status: "NEW",
    assignedAgentId: null,
    internalNotes: [
      {
        id: "NOTE-seed-4",
        authorId: "agent-17",
        body: "Restricted intake. Night watch opened it. Hale has not forwarded the spike to the clerk terminal.",
        createdAt: "2016-04-26T09:00:00.000Z",
      },
    ],
    createdAt: "2016-04-26T08:30:00.000Z",
    updatedAt: "2016-04-26T09:00:00.000Z",
  },
];

export function seedRecoveryQueue(repo: InMemoryRequestRepository): void {
  repo.seed(SEEDED);
}
