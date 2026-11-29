import type { InMemoryRequestRepository } from "./adapters/in-memory-request-repository";
import type { ServiceRequestProps } from "@/src/domain/service-request";

const opened = "2016-04-18T16:00:00.000Z";

/** Intake opened the week the fishing boat landed the recorder. */
const SEEDED: ServiceRequestProps[] = [
  {
    id: "REQ-1042",
    title: "Transcribe the Pacific recorder",
    description:
      "Two recordings. The 27 August evacuation reel is about four minutes: Watkins on the vents, and, on some editions, Bartolozzi’s hello, Algo in the corridor, Baker on the gun. The 07:30 distress fragment is a separate tape, dated 29 August. Do not merge them. Flag anything after the breakdown as unreadable.",
    category: "BLACK_BOX_ACCESS",
    requesterId: "employee-1",
    status: "NEW",
    assignedAgentId: null,
    internalNotes: [],
    createdAt: opened,
    updatedAt: opened,
  },
  {
    id: "REQ-1048",
    title: "Manifest SC-84 against the flight portrait",
    description:
      "The portrait has five: Watkins, Baker, Waldron, Bartolozzi, Algo. SC-84 is another vessel and adds Guzman, Stewart, and Williams. A secondary note puts Baker, Guzman, and Stewart in a pod, fates open. Williams is on that crew list, not confirmed in the pod. Do not merge the lists.",
    category: "ARCHIVE_DISCREPANCY",
    requesterId: "employee-1",
    status: "ASSIGNED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-1",
        authorId: "agent-17",
        body: "Forest on the science log is Forrest Waldron. One file.",
        createdAt: "2016-04-19T11:00:00.000Z",
      },
    ],
    createdAt: "2016-04-19T09:00:00.000Z",
    updatedAt: "2016-04-19T11:00:00.000Z",
  },
  {
    id: "REQ-1055",
    title: "Baker, survivor roll",
    description:
      "Priority. The roll credits Case Baker with survival and a pod departure. It does not date his return. The cracked cabin plate says he never left the ship. A note mentions a second life sign. Nothing else confirms a second passenger. The roll stands. The plate stays in the drawer.",
    category: "LONE_SURVIVOR_REVIEW",
    requesterId: "employee-1",
    status: "IN_PROGRESS",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-2",
        authorId: "agent-17",
        body: "Phaethon names him as a witness. The year on that proposal disagrees with itself. It is not proof he came home.",
        createdAt: "2016-04-20T15:00:00.000Z",
      },
    ],
    createdAt: "2016-04-18T18:00:00.000Z",
    updatedAt: "2016-04-20T15:00:00.000Z",
  },
  {
    id: "REQ-1060",
    title: "One tag for the hostile",
    description:
      "Chase files say Keys. The casualty roll says Keis. Waldron’s log spells Kies. One register. A change of spelling is not a second organism. An unverified sleeve says they already had Algo’s name. That is not a finding.",
    category: "KEY_CONTAINMENT",
    requesterId: "employee-1",
    status: "NEW",
    assignedAgentId: null,
    internalNotes: [],
    createdAt: "2016-04-21T08:00:00.000Z",
    updatedAt: "2016-04-21T08:00:00.000Z",
  },
  {
    id: "REQ-1071",
    title: "7:30 call, speaker",
    description:
      "29 August, 07:30. A voice like Waldron’s reaches Mission Control and the fragment ends. Identification is by resemblance only. A sealed note wonders if something else finished the call. That note is not the working conclusion. Leave the channel without a firm attribution.",
    category: "COMMS_INCIDENT",
    requesterId: "employee-1",
    status: "RESOLVED",
    assignedAgentId: "agent-17",
    internalNotes: [],
    createdAt: "2016-04-22T12:00:00.000Z",
    updatedAt: "2016-04-23T09:00:00.000Z",
  },
  {
    id: "REQ-0991",
    title: "Pacific box, intake closed",
    description:
      "Fishing boat, April 2016. The recorder came in without a transport record. The 1965 distress box is a separate ledger. The speaker is unknown. The 2167 fragment failed chronology and sits in the annex, not in this crate.",
    category: "HARDWARE_VAULT",
    requesterId: "employee-1",
    status: "CLOSED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-3",
        authorId: "supervisor-3",
        body: "The annex keeps the 2167 date as written. Nobody is to file it as a 2016 recovery.",
        createdAt: "2016-04-25T16:00:00.000Z",
      },
    ],
    createdAt: "2016-04-18T10:00:00.000Z",
    updatedAt: "2016-04-25T16:00:00.000Z",
  },
  {
    id: "REQ-1104",
    title: "Hull vent acoustic spike — Bay 2",
    description:
      "Opened by the night watch, not by Reeves. A key signature in the vent mic. Analysts and the supervisor can see this file. The clerk's terminal cannot.",
    category: "KEY_CONTAINMENT",
    requesterId: "officer-4",
    status: "NEW",
    assignedAgentId: null,
    internalNotes: [
      {
        id: "NOTE-seed-4",
        authorId: "agent-17",
        body: "Restricted intake. Do not copy this note onto the clerk terminal.",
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
