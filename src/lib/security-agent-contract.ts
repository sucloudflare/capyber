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

export function isSecurityAgentEvent(value: unknown): value is SecurityAgentEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as Record<string, unknown>;
  return (
    event.schemaVersion === SECURITY_AGENT_SCHEMA_VERSION &&
    typeof event.eventId === "string" && event.eventId.length >= 16 && event.eventId.length <= 128 &&
    typeof event.deviceId === "string" && event.deviceId.length >= 8 && event.deviceId.length <= 128 &&
    (event.platform === "windows" || event.platform === "linux") &&
    typeof event.type === "string" &&
    typeof event.observedAt === "string" && !Number.isNaN(Date.parse(event.observedAt)) &&
    typeof event.payload === "object" && event.payload !== null
  );
}

export function containsForbiddenTelemetry(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  if (Array.isArray(value)) return value.some(containsForbiddenTelemetry);
  return Object.entries(value).some(([key, nested]) =>
    (FORBIDDEN_TELEMETRY_FIELDS as readonly string[]).includes(key) || containsForbiddenTelemetry(nested),
  );
}
