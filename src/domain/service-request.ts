import { DomainError } from "./errors";
import type { InternalNote } from "./internal-note";
import type { RequestCategory, RequestStatus } from "./types";

export type ServiceRequestProps = {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  requesterId: string;
  status: RequestStatus;
  assignedAgentId: string | null;
  internalNotes: InternalNote[];
  createdAt: string;
  updatedAt: string;
};

export class ServiceRequest {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly category: RequestCategory;
  readonly requesterId: string;
  status: RequestStatus;
  assignedAgentId: string | null;
  readonly internalNotes: InternalNote[];
  readonly createdAt: string;
  updatedAt: string;

  private constructor(props: ServiceRequestProps) {
    this.id = props.id;
    this.title = props.title;
    this.description = props.description;
    this.category = props.category;
    this.requesterId = props.requesterId;
    this.status = props.status;
    this.assignedAgentId = props.assignedAgentId;
    this.internalNotes = [...props.internalNotes];
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  static createNew(props: {
    id: string;
    title: string;
    description: string;
    category: RequestCategory;
    requesterId: string;
    createdAt: string;
  }): ServiceRequest {
    ServiceRequest.assertNonEmptyTitleAndDescription(props.title, props.description);
    return new ServiceRequest({
      id: props.id,
      title: props.title.trim(),
      description: props.description.trim(),
      category: props.category,
      requesterId: props.requesterId,
      status: "NEW",
      assignedAgentId: null,
      internalNotes: [],
      createdAt: props.createdAt,
      updatedAt: props.createdAt,
    });
  }

  static rehydrate(props: ServiceRequestProps): ServiceRequest {
    return new ServiceRequest(props);
  }

  static assertNonEmptyTitleAndDescription(title: string, description: string): void {
    if (!title.trim() || !description.trim()) {
      throw new DomainError("VALIDATION", "Title and description cannot be empty");
    }
  }

  assertModifiableByAgent(): void {
    if (this.status === "CLOSED") {
      throw new DomainError(
        "FORBIDDEN",
        "A closed request cannot be modified by an agent",
      );
    }
  }

  assign(agentId: string, updatedAt: string): void {
    this.assertModifiableByAgent();
    if (!agentId.trim()) {
      throw new DomainError("VALIDATION", "Agent id is required");
    }
    this.assignedAgentId = agentId;
    if (this.status === "NEW") {
      this.status = "ASSIGNED";
    }
    this.updatedAt = updatedAt;
  }

  changeStatus(newStatus: RequestStatus, updatedAt: string): void {
    this.assertModifiableByAgent();
    if (!ServiceRequest.isValidTransition(this.status, newStatus)) {
      throw new DomainError(
        "INVALID_TRANSITION",
        `Cannot transition from ${this.status} to ${newStatus}`,
      );
    }
    if (newStatus === "IN_PROGRESS" && !this.assignedAgentId) {
      throw new DomainError(
        "INVALID_TRANSITION",
        "Request must be assigned before IN_PROGRESS",
      );
    }
    this.status = newStatus;
    this.updatedAt = updatedAt;
  }

  static isValidTransition(from: RequestStatus, to: RequestStatus): boolean {
    if (from === to) return true;
    const allowed: Record<RequestStatus, RequestStatus[]> = {
      NEW: ["ASSIGNED"],
      ASSIGNED: ["IN_PROGRESS", "ASSIGNED"],
      IN_PROGRESS: ["RESOLVED"],
      RESOLVED: ["CLOSED"],
      CLOSED: [],
    };
    return allowed[from].includes(to);
  }

  addNote(note: InternalNote, updatedAt: string): InternalNote[] {
    this.assertModifiableByAgent();
    this.internalNotes.push(note);
    this.updatedAt = updatedAt;
    return [...this.internalNotes];
  }

  toProps(): ServiceRequestProps {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      category: this.category,
      requesterId: this.requesterId,
      status: this.status,
      assignedAgentId: this.assignedAgentId,
      internalNotes: [...this.internalNotes],
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

export function canCloseRequest(actorRole: string): boolean {
  return actorRole === "SUPERVISOR";
}
