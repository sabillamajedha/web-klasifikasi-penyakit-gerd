const FEATURES = [
  "age",
  "heartburn",
  "regurgitation",
  "epigastricPain",
  "nausea",
  "dysphagia",
  "nightSymptoms",
  "bloating",
  "belching",
  "chestPain",
];

// Normalisasi min-max agar fitur numerik (usia) tidak mendominasi jarak
function getRanges(dataset) {
  const ranges = {};
  FEATURES.forEach((feature) => {
    const values = dataset.map((item) => Number(item[feature]));
    ranges[feature] = {
      min: Math.min(...values),
      max: Math.max(...values),
    };
  });
  return ranges;
}

function normalize(value, range) {
  const span = range.max - range.min;
  return span === 0 ? 0 : (value - range.min) / span;
}

function distance(a, b, ranges) {
  let sum = 0;
  FEATURES.forEach((feature) => {
    const difference =
      normalize(Number(a[feature]), ranges[feature]) -
      normalize(Number(b[feature]), ranges[feature]);
    sum += difference * difference;
  });
  return Math.sqrt(sum);
}

export function knnPredict(dataset, input, k = 3) {
  const ranges = getRanges(dataset);

  const distances = dataset.map((item) => ({
    ...item,
    distance: distance(item, input, ranges),
  }));

  distances.sort((a, b) => a.distance - b.distance);

  const neighbors = distances.slice(0, k);

  const votes = {};
  neighbors.forEach((neighbor) => {
    votes[neighbor.label] = (votes[neighbor.label] || 0) + 1;
  });

  const prediction = Object.keys(votes).sort(
    (a, b) => votes[b] - votes[a]
  )[0];

  const confidence = votes[prediction] / k;

  return { prediction, confidence, neighbors, votes, k };
}
