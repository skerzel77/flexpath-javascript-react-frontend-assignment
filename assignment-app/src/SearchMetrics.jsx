const metricDefinitions = [
  { field: "App Usage Time (min/day)", title: "App Usage Time (min/day)", unit: "Minutes" },
  { field: "Screen On Time (hours/day)", title: "Screen On Time (hours/day)", unit: "Hours" },
  { field: "Number of Apps Installed", title: "Number of Apps Installed", unit: "Apps" },
  { field: "Age", title: "Age", unit: "Years Old" },
];
const metricNumberFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const averageNumberFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

function validateResults(props, propertyName, componentName) {
  const records = props[propertyName];
  if (Array.isArray(records) && records.every((record) => typeof record === "object" && record !== null)) {
    return null;
  }
  return new Error(`${componentName} expected ${propertyName} to be an array of records.`);
}

function calculateMetricValues(records, field) {
  const values = records
    .map((record) => Number(record[field]))
    .filter((value) => Number.isFinite(value))
    .sort((left, right) => left - right);

  if (values.length === 0) {
    return { average: 0, median: 0 };
  }

  const middleIndex = Math.floor(values.length / 2);
  const median = values.length % 2 === 0
    ? (values[middleIndex - 1] + values[middleIndex]) / 2
    : values[middleIndex];
  const average = values.reduce((total, value) => total + value, 0) / values.length;

  return { average, median };
}

function SearchMetrics({ results }) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-5 my-4">
      {metricDefinitions.map((metric) => {
        const { average, median } = calculateMetricValues(results, metric.field);

        return (
          <div className="col" key={metric.field}>
            <div className="card h-100 text-center">
              <div className="card-body py-2">
                <h2 className="h6 card-title fw-bold" style={{ fontSize: "1.1rem" }}>
                  {metric.title}
                </h2>
                <p className="mb-2">
                  Average - {averageNumberFormatter.format(average)} {metric.unit}
                </p>
                <p className="mb-0">
                  Median - {metricNumberFormatter.format(median)} {metric.unit}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

SearchMetrics.propTypes = { results: validateResults };

export default SearchMetrics;