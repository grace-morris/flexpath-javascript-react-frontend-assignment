import { createContext, useContext, useState } from "react";

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function runSearch(filterType, keyword) {
    setStatus("loading");
    setError(null);

    const params = new URLSearchParams();
    if (keyword) params.set("keyword", keyword);
    params.set("filterType", filterType);
    const url = `/api/data/search${params.toString() ? `?${params.toString()}` : ""}`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Request failed with error ${response.status}`);
      }
      const data = await response.json();
      setStatus("success");
      setResults(data);
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  return (
    <SearchContext.Provider
      value={{
        results,
        setResults,
        status,
        setStatus,
        error,
        setError,
        runSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearchResults() {
  return useContext(SearchContext);
}
