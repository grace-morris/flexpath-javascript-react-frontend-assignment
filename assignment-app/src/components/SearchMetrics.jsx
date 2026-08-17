import { useSearchResults } from "../SearchContext";

function average(numbers) {
  if (numbers.length === 0) return 0;
  const total = numbers.reduce((sum, n) => sum + n, 0);
  let avg = total / numbers.length;
  return avg.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function median(numbers) {
  if (numbers.length === 0) return 0;
  const sorted = [...numbers].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const med =
    sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
  return med.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function SearchMetrics() {
  const { results } = useSearchResults();
  const metricConfig = [
    {
      field: "App Usage Time (min/day)",
      label: "App Usage Time (min/day)",
      unit: "Minutes",
    },
    {
      field: "Screen On Time (hours/day)",
      label: "Screen On Time (hours/day)",
      unit: "Hours",
    },
    {
      field: "Number of Apps Installed",
      label: "Number of Apps Installed",
      unit: "Apps",
    },
    { field: "Age", label: "Age", unit: "Years Old" },
  ];

  return (
    <div className="row row-cols-4 g-3 mb-4">
      {metricConfig.map((metric) => {
        const numbers = results.map((record) =>
          parseFloat(record[metric.field]),
        );
        return (
          <div className="col" key={metric.field}>
            <div className="card h-100" key={metric.field}>
              <div className="card-body text-center">
                <h5 className="card-title">{metric.label}</h5>
                <p className="card-text">
                  Average - {average(numbers)} {metric.unit}
                </p>
                <p className="card-text">
                  Median - {median(numbers)} {metric.unit}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
