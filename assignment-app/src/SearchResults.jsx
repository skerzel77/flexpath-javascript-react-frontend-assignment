const defaultResultFields = [
  "User ID",
  "Device Model",
  "Operating System",
  "App Usage Time (min/day)",
  "Screen On Time (hours/day)",
  "Battery Drain (mAh/day)",
  "Number of Apps Installed",
  "Data Usage (MB/day)",
  "Age",
  "Gender",
  "User Behavior Class",
];

function validateResults(props, propertyName, componentName) {
  const records = props[propertyName];
  if (Array.isArray(records) && records.every((record) => typeof record === "object" && record !== null)) {
    return null;
  }
  return new Error(`${componentName} expected ${propertyName} to be an array of records.`);
}

function SearchResults({ results }) {
  const fields = results.length > 0 ? Object.keys(results[0]) : defaultResultFields;

  return (
    <div className="table-responsive mt-4">
      <table className="table table-striped">
        <thead>
          <tr>
            {fields.map((field) => (
              <th className="text-start" scope="col" key={field}>{field}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {results.map((record, rowIndex) => (
            <tr key={record["User ID"] ?? rowIndex}>
              {fields.map((field) => (
                <td className="text-start" key={field}>{record[field] ?? ""}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

SearchResults.propTypes = { results: validateResults };

export default SearchResults;