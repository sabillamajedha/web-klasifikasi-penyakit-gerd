const FEATURES = [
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

export function trainNaiveBayes(dataset) {

  const classes = [
    "GERD",
    "NON-GERD",
  ];

  const model = {};

  classes.forEach((label) => {

    const classData =
      dataset.filter(
        (item) => item.label === label
      );

    model[label] = {
      total: classData.length,
      probability:
        classData.length / dataset.length,
      features: {},
    };

    FEATURES.forEach((feature) => {

      const yesCount =
        classData.filter(
          (item) => item[feature] === 1
        ).length;

      // Laplace smoothing
      const probability =
        (yesCount + 1) /
        (classData.length + 2);

      model[label].features[feature] =
        probability;
    });
  });

  return model;
}


export function naiveBayesPredict(
  model,
  input
) {

  const results = {};

  Object.keys(model).forEach((label) => {

    let probability =
      model[label].probability;

    FEATURES.forEach((feature) => {

      const p =
        model[label].features[feature];

      if (input[feature] === 1) {
        probability *= p;
      } else {
        probability *= 1 - p;
      }

    });

    results[label] = probability;
  });

  const prediction =
    Object.keys(results).sort(
      (a, b) =>
        results[b] - results[a]
    )[0];

  // Normalisasi probabilitas menjadi confidence (jumlah ke-2 tidak selalu 0)
  const total = Object.values(results).reduce((sum, v) => sum + v, 0) || 1;
  const confidence = {};
  Object.keys(results).forEach((label) => {
    confidence[label] = results[label] / total;
  });

  return {
    prediction,
    probabilities: results,
    confidence,
    scores: confidence,
  };
}