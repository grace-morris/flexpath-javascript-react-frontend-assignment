import { useSearchResults } from "../SearchContext"; // adjust path to match where your context file actually lives

export function SearchResults() {
  const { results, status, error } = useSearchResults();

  if (status === "error") {
    return <p style={{ color: "red" }}>{error}</p>;
  }
  if (status === "loading") {
    return <p>Loading Records...</p>;
  }

  const columns = [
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

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          {columns.map((col) => (
            <th className="text-start" key={col}>
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {results.map((record) => (
          <tr key={record["User ID"]}>
            {columns.map((col) => (
              <td className="text-start" key={col}>
                {record[col]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
