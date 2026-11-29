import type { InMemoryRequestRepository } from "./adapters/in-memory-request-repository";
import type { ServiceRequestProps } from "@/src/domain/service-request";

const opened = "2016-04-18T16:00:00.000Z";

/** Intake opened the week the fishing boat landed the recorder. */
const SEEDED: ServiceRequestProps[] = [
  {
    id: "REQ-1042",
    title: "Transcribe the Pacific recorder",
    description:
      "Four minutes from 27 August 2011. Watkins on the vents, Bartolozzi’s hello, Algo in the corridor, Waldron’s 7:30 call, Baker on the gun. Flag anything after the scream as unreadable.",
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
      "The portrait has five: Watkins, Baker, Waldron, Bartolozzi, Algo. SC-84 adds Guzman, Stewart, and Williams and calls three of them unknown. Do not merge the lists. The portrait is the crew.",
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
      "Priority. The casualty roll says Case Baker lived and reached the pod. The cracked cabin plate says he bled out holding the line. A second life sign was in the pod. The roll stands. The plate stays in the drawer.",
    category: "LONE_SURVIVOR_REVIEW",
    requesterId: "employee-1",
    status: "IN_PROGRESS",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-2",
        authorId: "agent-17",
        body: "He will not describe the second life sign. Phaethon still needs him as the witness.",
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
      "Chase files say Keys. The casualty roll says Keis. Waldron’s log spells Kies. Same creature, already hunting Algo before launch. One vault tag or the search splits the boarding in three.",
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
      "Waldron has the control room. The call reaches NASA and dies in a scream. A sealed note says something called Triple T may have finished the call in his voice. Leave the speaker as Waldron unless the note is unsealed.",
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
      "Fishing boat, April 2016. The recorder, the loose 2167 fragment, and the 1965 box were in the same crate. Hardware logged the crate and closed the landing report.",
    category: "HARDWARE_VAULT",
    requesterId: "employee-1",
    status: "CLOSED",
    assignedAgentId: "agent-17",
    internalNotes: [
      {
        id: "NOTE-seed-3",
        authorId: "supervisor-3",
        body: "Crate is in the vault. The 2167 date stays on the fragment. Nobody is to “correct” it.",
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
