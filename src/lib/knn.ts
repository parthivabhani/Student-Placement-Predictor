import { dataset, featureKeys, type FeatureKey, type Student } from "./dataset";

export type Input = Record<FeatureKey, number>;

// Compute min/max for normalization
const stats = (() => {
  const s: Record<FeatureKey, { min: number; max: number }> = {} as any;
  for (const k of featureKeys) {
    const vals = dataset.map((d) => d[k] as number);
    s[k] = { min: Math.min(...vals), max: Math.max(...vals) };
  }
  return s;
})();

function normalize(input: Input): number[] {
  return featureKeys.map((k) => {
    const { min, max } = stats[k];
    const range = max - min || 1;
    return (input[k] - min) / range;
  });
}

function rawVec(input: Input): number[] {
  return featureKeys.map((k) => input[k]);
}

function euclidean(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += (a[i] - b[i]) ** 2;
  return Math.sqrt(sum);
}

export type Neighbor = {
  student: Student;
  distance: number;
  index: number;
};

export type PredictionResult = {
  prediction: 0 | 1;
  confidence: number; // 0..1
  neighbors: Neighbor[];
  votesPlaced: number;
  votesNot: number;
};

export function knnPredict(input: Input, k: number, scale: boolean): PredictionResult {
  const queryVec = scale ? normalize(input) : rawVec(input);
  const distances: Neighbor[] = dataset.map((student, index) => {
    const dVec = scale
      ? normalize({
          cgpa: student.cgpa,
          projects: student.projects,
          internships: student.internships,
          aptitude: student.aptitude,
          communication: student.communication,
          logical: student.logical,
        })
      : rawVec({
          cgpa: student.cgpa,
          projects: student.projects,
          internships: student.internships,
          aptitude: student.aptitude,
          communication: student.communication,
          logical: student.logical,
        });
    return { student, distance: euclidean(queryVec, dVec), index };
  });

  distances.sort((a, b) => a.distance - b.distance);
  const top = distances.slice(0, k);
  const votesPlaced = top.filter((n) => n.student.placed === 1).length;
  const votesNot = k - votesPlaced;
  const prediction: 0 | 1 = votesPlaced >= votesNot ? 1 : 0;
  const confidence = Math.max(votesPlaced, votesNot) / k;
  return { prediction, confidence, neighbors: top, votesPlaced, votesNot };
}

// Leave-one-out accuracy for given k & scaling
export function loocvAccuracy(k: number, scale: boolean): number {
  let correct = 0;
  for (let i = 0; i < dataset.length; i++) {
    const test = dataset[i];
    const queryVec = scale
      ? normalize(test as any)
      : rawVec(test as any);
    const dists = dataset
      .map((s, idx) => {
        if (idx === i) return null;
        const v = scale ? normalize(s as any) : rawVec(s as any);
        return { placed: s.placed, distance: euclidean(queryVec, v) };
      })
      .filter(Boolean) as { placed: 0 | 1; distance: number }[];
    dists.sort((a, b) => a.distance - b.distance);
    const top = dists.slice(0, k);
    const v1 = top.filter((n) => n.placed === 1).length;
    const pred = v1 >= top.length - v1 ? 1 : 0;
    if (pred === test.placed) correct++;
  }
  return correct / dataset.length;
}

export function accuracyCurve(scale: boolean): { k: number; accuracy: number }[] {
  const out: { k: number; accuracy: number }[] = [];
  for (let k = 1; k <= 15; k++) {
    out.push({ k, accuracy: +(loocvAccuracy(k, scale) * 100).toFixed(2) });
  }
  return out;
}
