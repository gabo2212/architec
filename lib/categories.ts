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
    "Keys, keis, and kies are one hostile. Waldron spelled it K-I-E-S so the files would not split.",
  BLACK_BOX_ACCESS:
    "Access to the Pacific recorder: the 27 August evacuation and Waldron’s ice log.",
  ARCHIVE_DISCREPANCY:
    "A plate in the crate contradicts the casualty roll. Keep it. Do not let it overwrite the roll.",
  HARDWARE_VAULT:
    "The ship, the pod, the Europa wreck, or the box the fishing boat brought in.",
  COMMS_INCIDENT:
    "The 7:30 call, a missing answer, or a voice that may not be the speaker.",
  GENERAL_INQUIRY: "Anything else the recovery desk still has to file.",
  LONE_SURVIVOR_REVIEW:
    "Priority. The roll says Baker lived. The cabin plate says he did not. The roll stands until a body says otherwise.",
};
