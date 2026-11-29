import type { RequestCategory } from "@/src/domain/types";

export const CATEGORY_LABELS: Record<RequestCategory, string> = {
  KEY_CONTAINMENT: "Keys / Keis / Kies",
  BLACK_BOX_ACCESS: "Flight recorder",
  ARCHIVE_DISCREPANCY: "Damaged plate",
  HARDWARE_VAULT: "Wreck hardware",
  COMMS_INCIDENT: "Radio call",
  GENERAL_INQUIRY: "General inquiry",
  LONE_SURVIVOR_REVIEW: "Survivor roll",
};

export const STATUS_READOUT: Record<
  "NEW" | "ASSIGNED" | "IN_PROGRESS" | "RESOLVED" | "CLOSED",
  string
> = {
  NEW: "NEW · SIGNAL LOST",
  ASSIGNED: "ASSIGNED · RECOVERED",
  IN_PROGRESS: "IN PROGRESS · CONTAMINATED",
  RESOLVED: "RESOLVED · CONTAINED",
  CLOSED: "CLOSED · SEALED",
};

export const THREAT_LABEL: Record<RequestCategory, string> = {
  KEY_CONTAINMENT: "KEY PROXIMITY",
  BLACK_BOX_ACCESS: "AUDIO FRAGMENT",
  ARCHIVE_DISCREPANCY: "FILE SPLIT",
  HARDWARE_VAULT: "HULL BREACH",
  COMMS_INCIDENT: "SIGNAL FAULT",
  GENERAL_INQUIRY: "ROUTINE",
  LONE_SURVIVOR_REVIEW: "SURVIVOR CONFLICT",
};

export const CATEGORY_HELP: Record<RequestCategory, string> = {
  KEY_CONTAINMENT:
    "Keys, Keis, and Kies are one register. A change of spelling is not a second organism.",
  BLACK_BOX_ACCESS:
    "The Pacific recorder: the 27 August evacuation reel and the 29 August 07:30 fragment are separate tapes.",
  ARCHIVE_DISCREPANCY:
    "A plate in the crate contradicts the casualty roll. Keep it. Do not let it overwrite the roll.",
  HARDWARE_VAULT:
    "The ship reported lost toward Jupiter, the pod, or the box the fishing boat brought in. The Europa wreck is another account.",
  COMMS_INCIDENT:
    "The 29 August 07:30 call, a missing answer, or a voice that may not be the speaker.",
  GENERAL_INQUIRY: "Anything else the recovery desk still has to file.",
  LONE_SURVIVOR_REVIEW:
    "Priority. The roll credits Baker with survival. It does not date his return. The cabin plate says he did not leave. The roll stands.",
};
