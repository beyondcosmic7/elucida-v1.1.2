export interface MarvelCharacter {
  id: string;
  name: string;
  alias: string[];
  universeId: string;
  classification: "HERO" | "VILLAIN" | "VARIANT" | "UNKNOWN";
  status: "ACTIVE" | "DECEASED" | "PRUNED" | "UNKNOWN";
  firstAppearance: string;
  phase: number;
  variants: string[];
  nexusEvents: string[];
  powerLevel: number;
  affiliation: string[];
  description: string;
  imageUrl: string;
  tvaFileNumber: string;
  threatLevel: "OMEGA" | "ALPHA" | "BETA" | "GAMMA" | "MINIMAL";
}

export interface Universe {
  id: string;
  designation: string;
  name: string;
  status: "SACRED" | "BRANCHED" | "PRUNED" | "NEXUS" | "UNKNOWN";
  stability: number;
  keyCharacters: string[];
  keyEvents: string[];
  branchPoint: string | null;
  branchDate: string | null;
  description: string;
  tvaClassification: string;
  coordinates: { x: number; y: number };
  threatAssessment: string;
}

export interface NexusEvent {
  id: string;
  title: string;
  type: "NEXUS_EVENT" | "INCURSION" | "SACRED" | "PRUNED" | "CATALYST";
  date: string;
  universeId: string;
  characters: string[];
  consequence: string;
  branchCreated: string | null;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | "OMEGA";
  pruned: boolean;
  description: string;
  phase: number;
  tvaReportNumber: string;
  position: number;
}

export interface Variant {
  id: string;
  baseCharacterId: string;
  variantDesignation: string;
  universeId: string;
  divergencePoint: string;
  traits: string[];
  status: "ACTIVE" | "PRUNED" | "RESET" | "NEXUS";
  tvaFileNumber: string;
  description: string;
  threatLevel: "OMEGA" | "ALPHA" | "BETA" | "GAMMA" | "MINIMAL";
}

export interface TimelinePhase {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  events: string[];
  color: string;
}
