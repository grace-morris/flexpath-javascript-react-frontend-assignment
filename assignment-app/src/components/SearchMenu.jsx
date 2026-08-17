import { useState } from "react";
import { useSearchResults } from "../SearchContext";

export function SearchMenu() {
  const [filterType, setFilterType] = useState("model");
  const [keyword, setKeyword] = useState("");
  const { status, results, runSearch } = useSearchResults();
  let message;
  if (status === "loading") {
    message = "Loading...";
  } else if (results.length > 0) {
    message = `Displaying ${results.length} Records`;
  } else {
    message = "No Records To Display";
  }

  return (
    <div>
      <div className="mb-3">
        <label className="form-label">
          Select data point to filter search by
        </label>
        <select
          className="form-select"
          value={filterType}
          onChange={(event) => setFilterType(event.target.value)}
        >
          <option value="model">Model</option>
          <option value="gender">Gender</option>
          <option value="operatingSystem">Operating System</option>
          <option value="behaviorclass">Behavior Class</option>
        </select>
      </div>
      <div className="mb-3">
        <input
          className="form-control"
          type="text"
          placeholder="Search By Keyword"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
      </div>
      <div className="mb-3">
        <button
          className="btn btn-outline-dark w-100"
          type="button"
          onClick={(event) => runSearch(filterType, keyword)}
        >
          Search
        </button>
      </div>
      <p>{message}</p>
    </div>
  );
}
