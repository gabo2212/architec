export const REQUEST_STATUSES = [
  "NEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const REQUEST_CATEGORIES = [
  "KEY_CONTAINMENT",
  "BLACK_BOX_ACCESS",
  "ARCHIVE_DISCREPANCY",
  "HARDWARE_VAULT",
  "COMMS_INCIDENT",
  "GENERAL_INQUIRY",
  "LONE_SURVIVOR_REVIEW",
] as const;

export type RequestCategory = (typeof REQUEST_CATEGORIES)[number];

export const ROLES = ["EMPLOYEE", "AGENT", "SUPERVISOR"] as const;

export type Role = (typeof ROLES)[number];

export type Actor = {
  id: string;
  role: Role;
  displayName: string;
};
