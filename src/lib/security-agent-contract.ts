/** Versioned, privacy-bounded contract shared by Windows/Linux agents and the gateway. */
export const SECURITY_AGENT_SCHEMA_VERSION = 1 as const;

export type SecurityAgentPlatform = "windows" | "linux";

export type SecurityAgentEventType =
  | "inventory"
  | "process_snapshot"
  | "firewall_status"
  | "update_posture"
  | "integrity_result";

export interface SecurityAgentEvent<TPayload extends object = object> {
  schemaVersion: typeof SECURITY_AGENT_SCHEMA_VERSION;
  eventId: string;
  deviceId: string;
  platform: SecurityAgentPlatform;
  type: SecurityAgentEventType;
  observedAt: string;
  payload: TPayload;
}

export interface InventoryPayload {
  agentVersion: string;
  osVersion: string;
  architecture: string;
  hostname?: string;
}

export interface ProcessSnapshotPayload {
  processes: Array<{
    name: string;
    executablePath?: string;
    sha256?: string;
  }>;
}

export interface FirewallStatusPayload {
  enabled: boolean;
  profiles?: Array<{ name: string; enabled: boolean }>;
}

export interface IntegrityResultPayload {
  path: string;
  sha256: string;
  expectedSha256?: string;
  matchesExpected?: boolean;
}

/** Fields that are explicitly forbidden in telemetry payloads. */
export const FORBIDDEN_TELEMETRY_FIELDS = [
  "commandLine",
  "arguments",
  "keystrokes",
  "screenCapture",
  "microphone",
  "camera",
  "networkPayload",
  "credentials",
  "browserHistory",
  "radioContent",
] as const;
