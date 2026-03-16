// ── Primitives ────────────────────────────────────────────────────────────────

/** How well the user knows a cluster. 1 = no idea, 5 = fully confident. */
export type ConfidenceLevel = 1 | 2 | 3 | 4 | 5;

/** Study progress state for a cluster. */
export type ClusterStatus =
  | "not-started"
  | "in-progress"
  | "confident"
  | "needs-review";

// ── Constants ─────────────────────────────────────────────────────────────────

export const CONFIDENCE_LABELS: Record<ConfidenceLevel, string> = {
  1: "No idea",
  2: "Vague",
  3: "Familiar",
  4: "Solid",
  5: "Mastered",
};

/** Days before re-reviewing a cluster, based on last confidence rating. */
export const REVIEW_INTERVAL_DAYS: Record<ConfidenceLevel, number> = {
  1: 1,
  2: 2,
  3: 4,
  4: 7,
  5: 14,
};

// ── Entities ──────────────────────────────────────────────────────────────────

export interface Course {
  id: string;
  title: string;
  examDate: string | null; // ISO 8601 date string
}

export interface Cluster {
  id: string;
  title: string;
  courseId: string;
  status: ClusterStatus;
  confidence: ConfidenceLevel | null; // null until first session
  lastStudied: string | null;         // ISO 8601 datetime string
  reviewAfter: string | null;         // ISO 8601 date string
}

/** Directed prerequisite edge: `fromClusterId` must be studied before `toClusterId`. */
export interface Dependency {
  id: string;
  fromClusterId: string;
  toClusterId: string;
}

export interface StudySession {
  id: string;
  clusterId: string;
  startedAt: string;             // ISO 8601 datetime string
  endedAt: string | null;        // null = session still active
  confidence: ConfidenceLevel | null; // recorded at session end
  flaggedForReview: boolean;
}
