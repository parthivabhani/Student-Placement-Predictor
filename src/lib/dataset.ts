// Synthetic placement dataset for KNN model
export type Student = {
  cgpa: number;
  projects: number;
  internships: number;
  aptitude: number;
  communication: number;
  logical: number;
  placed: 0 | 1;
};

export const dataset: Student[] = [
  { cgpa: 9.2, projects: 5, internships: 2, aptitude: 92, communication: 9, logical: 9, placed: 1 },
  { cgpa: 8.7, projects: 4, internships: 2, aptitude: 88, communication: 8, logical: 8, placed: 1 },
  { cgpa: 8.1, projects: 3, internships: 1, aptitude: 82, communication: 8, logical: 7, placed: 1 },
  { cgpa: 7.8, projects: 4, internships: 1, aptitude: 78, communication: 7, logical: 8, placed: 1 },
  { cgpa: 9.0, projects: 6, internships: 3, aptitude: 95, communication: 9, logical: 10, placed: 1 },
  { cgpa: 8.4, projects: 3, internships: 2, aptitude: 85, communication: 8, logical: 8, placed: 1 },
  { cgpa: 7.5, projects: 3, internships: 1, aptitude: 75, communication: 7, logical: 7, placed: 1 },
  { cgpa: 8.9, projects: 5, internships: 2, aptitude: 90, communication: 9, logical: 9, placed: 1 },
  { cgpa: 7.2, projects: 2, internships: 1, aptitude: 72, communication: 7, logical: 6, placed: 1 },
  { cgpa: 8.3, projects: 4, internships: 2, aptitude: 84, communication: 8, logical: 8, placed: 1 },
  { cgpa: 9.5, projects: 6, internships: 3, aptitude: 96, communication: 10, logical: 10, placed: 1 },
  { cgpa: 7.9, projects: 3, internships: 2, aptitude: 80, communication: 8, logical: 7, placed: 1 },
  { cgpa: 8.0, projects: 4, internships: 1, aptitude: 79, communication: 7, logical: 8, placed: 1 },
  { cgpa: 7.6, projects: 3, internships: 1, aptitude: 74, communication: 7, logical: 7, placed: 1 },
  { cgpa: 8.6, projects: 5, internships: 2, aptitude: 87, communication: 9, logical: 8, placed: 1 },
  { cgpa: 5.8, projects: 1, internships: 0, aptitude: 55, communication: 5, logical: 5, placed: 0 },
  { cgpa: 6.1, projects: 1, internships: 0, aptitude: 58, communication: 4, logical: 5, placed: 0 },
  { cgpa: 5.4, projects: 0, internships: 0, aptitude: 48, communication: 4, logical: 4, placed: 0 },
  { cgpa: 6.5, projects: 2, internships: 0, aptitude: 60, communication: 5, logical: 6, placed: 0 },
  { cgpa: 5.9, projects: 1, internships: 0, aptitude: 52, communication: 5, logical: 5, placed: 0 },
  { cgpa: 6.8, projects: 2, internships: 1, aptitude: 65, communication: 6, logical: 6, placed: 0 },
  { cgpa: 5.2, projects: 0, internships: 0, aptitude: 45, communication: 3, logical: 4, placed: 0 },
  { cgpa: 6.3, projects: 1, internships: 0, aptitude: 57, communication: 5, logical: 5, placed: 0 },
  { cgpa: 7.0, projects: 2, internships: 1, aptitude: 68, communication: 6, logical: 7, placed: 0 },
  { cgpa: 5.6, projects: 1, internships: 0, aptitude: 50, communication: 4, logical: 5, placed: 0 },
  { cgpa: 6.0, projects: 2, internships: 0, aptitude: 62, communication: 5, logical: 5, placed: 0 },
  { cgpa: 6.7, projects: 2, internships: 1, aptitude: 66, communication: 6, logical: 6, placed: 0 },
  { cgpa: 5.5, projects: 0, internships: 0, aptitude: 49, communication: 4, logical: 4, placed: 0 },
  { cgpa: 6.4, projects: 1, internships: 0, aptitude: 59, communication: 5, logical: 6, placed: 0 },
  { cgpa: 7.1, projects: 3, internships: 1, aptitude: 70, communication: 7, logical: 6, placed: 1 },
];

export const featureKeys = ["cgpa", "projects", "internships", "aptitude", "communication", "logical"] as const;
export type FeatureKey = typeof featureKeys[number];

export const featureLabels: Record<FeatureKey, string> = {
  cgpa: "CGPA",
  projects: "Projects",
  internships: "Internships",
  aptitude: "Aptitude",
  communication: "Communication",
  logical: "Logical",
};
