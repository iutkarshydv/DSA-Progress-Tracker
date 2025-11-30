// src/types/index.ts
export interface Problem {
  id: string;
  title: string;
  order: number;
  completed: boolean;
  starred: boolean;
  leetcodeUrl: string | null;
  gfgUrl: string | null;
  youtubeUrl: string | null;
  articleUrl: string | null;
  completedAt: Date | null;
  subtopicId: string;
}

export interface Subtopic {
  id: string;
  name: string;
  order: number;
  problems: Problem[];
}

export interface Topic {
  id: string;
  name: string;
  order: number;
  subtopics: Subtopic[];
}

export interface Stats {
  totalProblems: number;
  completedProblems: number;
  starredProblems: number;
  progressPercentage: number;
}
