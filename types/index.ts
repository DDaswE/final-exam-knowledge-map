// ── Primitives ────────────────────────────────────────────────────────────────

/** How well the user knows a topic. 1 = no idea, 5 = fully confident. */
export type ConfidenceLevel = 1 | 2 | 3 | 4 | 5;

/** Lifecycle state of a topic derived from study activity. */
export type TopicStatus =
  | "not-started"   // never studied
  | "in-progress"   // studied at least once, confidence < 4
  | "confident"     // confidence >= 4
  | "needs-review"; // flagged for re-study

// ── Constants ─────────────────────────────────────────────────────────────────

/** Human-readable label for each confidence level. */
export const CONFIDENCE_LABELS: Record<ConfidenceLevel, string> = {
  1: "No idea",
  2: "Vague",
  3: "Familiar",
  4: "Solid",
  5: "Mastered",
};

/**
 * How many days to wait before reviewing a topic again, based on last
 * confidence rating. Lower confidence = review sooner.
 */
export const REVIEW_INTERVAL_DAYS: Record<ConfidenceLevel, number> = {
  1: 1,
  2: 2,
  3: 4,
  4: 7,
  5: 14,
};

// ── Course ────────────────────────────────────────────────────────────────────

/**
 * A course represents one subject the user is studying toward a final exam.
 * It owns an ordered list of topic clusters.
 */
export interface Course {
  id: string;
  title: string;
  description: string;
  examDate: string | null; // ISO 8601 date string, e.g. "2025-05-15"
  createdAt: string;       // ISO 8601 datetime string
  clusterIds: string[];    // ordered: surface clusters first
}

// ── Topic Cluster ─────────────────────────────────────────────────────────────

/**
 * A named group of related topics within a course.
 * Clusters are the nodes in the knowledge dependency graph.
 */
export interface TopicCluster {
  id: string;
  title: string;
  description: string;
  courseId: string;
  topicIds: string[];
}

// ── Dependency ────────────────────────────────────────────────────────────────

/**
 * A directed prerequisite edge between two clusters.
 * `fromClusterId` must be understood before `toClusterId`.
 *
 * Stored as explicit records (not embedded ID arrays) so the graph can be
 * queried and rendered without reconstructing edges from both endpoints.
 */
export interface Dependency {
  id: string;
  fromClusterId: string; // prerequisite cluster
  toClusterId: string;   // cluster that depends on the prerequisite
}

// ── Topic ─────────────────────────────────────────────────────────────────────

/**
 * A single, atomic study item within a cluster.
 * Tracks progress, confidence, and scheduling for review.
 */
export interface Topic {
  id: string;
  title: string;
  clusterId: string;
  status: TopicStatus;
  confidence: ConfidenceLevel | null; // null until first study session
  lastStudied: string | null;         // ISO 8601 datetime string
  reviewAfter: string | null;         // ISO 8601 date — next scheduled review
  notes: string;                      // freeform user notes
}

// ── Study Session ─────────────────────────────────────────────────────────────

/**
 * A single topic interaction recorded within a study session.
 * One topic can have multiple entries across different sessions.
 */
export interface SessionEntry {
  topicId: string;
  confidence: ConfidenceLevel;
  flaggedForReview: boolean;
  studiedAt: string; // ISO 8601 datetime string
}

/**
 * A timed study session scoped to one cluster.
 * Accumulates `entries` as the user works through topics.
 * `endedAt` is null while the session is in progress.
 */
export interface StudySession {
  id: string;
  clusterId: string;
  startedAt: string;      // ISO 8601 datetime string
  endedAt: string | null; // null = session still active
  entries: SessionEntry[];
}
