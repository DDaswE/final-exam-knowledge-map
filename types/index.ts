// Core domain types for Final Exam Knowledge Map
// Populated incrementally as features are implemented.

export type TopicStatus = "not-started" | "in-progress" | "confident" | "needs-review";

export type ConfidenceLevel = 1 | 2 | 3 | 4 | 5;

export interface Topic {
  id: string;
  title: string;
  status: TopicStatus;
  confidence: ConfidenceLevel | null;
  clusterId: string;
  lastStudied: string | null; // ISO date string
}

export interface TopicCluster {
  id: string;
  title: string;
  courseId: string;
  topicIds: string[];
  dependsOn: string[]; // cluster IDs this cluster depends on
}

export interface Course {
  id: string;
  title: string;
  examDate: string | null; // ISO date string
  clusterIds: string[];
}
