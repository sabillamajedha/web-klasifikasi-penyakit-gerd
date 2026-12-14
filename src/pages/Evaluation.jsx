import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { dataset } from "../data/dataset";
import { knnPredict } from "../algorithms/knn";
import { trainNaiveBayes, naiveBayesPredict } from "../algorithms/naiveBayes";
import { evaluate } from "../algorithms/metrics";
import "../styles/common.css";
import "./Evaluation.css";

function ModelCard({ title, subtitle, metrics }) {
  const pct = (v) => `${(v * 100).toFixed(1)}%`;
  return (
    <div className="model-card">
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <div className="metrics">
        <div className="metric"><span>Akurasi</span><strong>{pct(metrics.accuracy)}</strong></div>
        <div className="metric"><span>Presisi</span><strong>{pct(metrics.precision)}</strong></div>
        <div className="metric"><span>Recall</span><strong>{pct(metrics.recall)}</strong></div>
        <div className="metric"><span>F1-Score</span><strong>{pct(metrics.f1)}</strong></div>
      </div>
    </div>
  );
}

function ConfusionTable({ title, matrix }) {
  return (
    <div className="confusion-card">
      <h3>Confusion Matrix — {title}</h3>
      <table className="data-table">
        <thead>
          <tr>
            <th>Aktual \ Prediksi</th>
            <th>GERD</th>
            <th>NON-GERD</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>GERD</td>
            <td>{matrix["GERD"]["GERD"]}</td>
            <td>{matrix["GERD"]["NON-GERD"]}</td>
          </tr>
          <tr>
            <td>NON-GERD</td>
            <td>{matrix["NON-GERD"]["GERD"]}</td>
            <td>{matrix["NON-GERD"]["NON-GERD"]}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function Evaluation() {
  const { knnEval, nbEval, chartData } = useMemo(() => {
    const knnEval = evaluate(dataset, (train, test) =>
      test.map((t) => knnPredict(train, t, 3).prediction)
    );
    const nbEval = evaluate(dataset, (train, test) => {
      const model = trainNaiveBayes(train);
      return test.map((t) => naiveBayesPredict(model, t).prediction);
    });
    const chartData = [
      { name: "Akurasi", KNN: +(knnEval.metrics.accuracy * 100).toFixed(1), NB: +(nbEval.metrics.accuracy * 100).toFixed(1) },
      { name: "Presisi", KNN: +(knnEval.metrics.precision * 100).toFixed(1), NB: +(nbEval.metrics.precision * 100).toFixed(1) },
      { name: "Recall", KNN: +(knnEval.metrics.recall * 100).toFixed(1), NB: +(nbEval.metrics.recall * 100).toFixed(1) },
      { name: "F1", KNN: +(knnEval.metrics.f1 * 100).toFixed(1), NB: +(nbEval.metrics.f1 * 100).toFixed(1) },
    ];
    return { knnEval, nbEval, chartData };
  }, []);

  return (
    <div className="evaluation-page">
      <h1>Evaluasi Model</h1>
      <p>
        Pengujian menggunakan split 80:20 ({knnEval.trainSize} data latih,{" "}
        {knnEval.testSize} data uji) secara deterministik.
      </p>

      <div className="model-grid">
        <ModelCard title="K-Nearest Neighbor" subtitle="K = 3, jarak Euclidean (ternormalisasi)" metrics={knnEval.metrics} />
        <ModelCard title="Naive Bayes" subtitle="Laplace smoothing pada fitur gejala biner" metrics={nbEval.metrics} />
      </div>

      <div className="chart-card">
        <h3>Perbandingan Performa</h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="KNN" fill="#087f72" radius={[6, 6, 0, 0]} />
            <Bar dataKey="NB" fill="#d97706" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <ConfusionTable title="KNN" matrix={knnEval.matrix} />
      <ConfusionTable title="Naive Bayes" matrix={nbEval.matrix} />
    </div>
  );
}

export default Evaluation;
