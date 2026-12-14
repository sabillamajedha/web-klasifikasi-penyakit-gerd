// Evaluasi model: train/test split, confusion matrix, akurasi, presisi, recall, F1

export const LABELS = ["GERD", "NON-GERD"];

export function trainTestSplit(data, ratio = 0.8, seed = 7) {
  // Shuffle deterministik (mulberry32)
  let s = seed;
  const rand = () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const shuffled = [...data].sort(() => rand() - 0.5);
  const cut = Math.floor(shuffled.length * ratio);
  return {
    train: shuffled.slice(0, cut),
    test: shuffled.slice(cut),
  };
}

export function confusionMatrix(yTrue, yPred) {
  const matrix = {};
  LABELS.forEach((actual) => {
    matrix[actual] = {};
    LABELS.forEach((predicted) => {
      matrix[actual][predicted] = 0;
    });
  });
  yTrue.forEach((actual, i) => {
    matrix[actual][yPred[i]]++;
  });
  return matrix;
}

export function computeMetrics(matrix) {
  // Kelas positif = GERD
  const tp = matrix["GERD"]["GERD"];
  const fn = matrix["GERD"]["NON-GERD"];
  const fp = matrix["NON-GERD"]["GERD"];
  const tn = matrix["NON-GERD"]["NON-GERD"];

  const accuracy = (tp + tn) / (tp + tn + fp + fn);
  const precision = tp / (tp + fp || 1);
  const recall = tp / (tp + fn || 1);
  const f1 = (2 * precision * recall) / (precision + recall || 1);

  return { accuracy, precision, recall, f1, tp, tn, fp, fn };
}

export function evaluate(dataset, predict, ratio = 0.8, seed = 7) {
  const { train, test } = trainTestSplit(dataset, ratio, seed);
  const yTrue = test.map((d) => d.label);
  const yPred = predict(train, test);
  const matrix = confusionMatrix(yTrue, yPred);
  const metrics = computeMetrics(matrix);
  return { metrics, matrix, trainSize: train.length, testSize: test.length };
}
