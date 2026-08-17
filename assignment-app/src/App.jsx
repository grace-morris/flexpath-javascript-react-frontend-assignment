import React from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import { useSearchResults, SearchProvider } from "./SearchContext";
import { SearchMenu } from "./components/SearchMenu";
import { SearchResults } from "./components/SearchResults";
import { SearchMetrics } from "./components/SearchMetrics";

function App() {
  return (
    <div>
      <SearchProvider>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
          <div className="navbar-nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ms-4${isActive ? " active" : ""}`
              }
            >
              User Behavior Data
            </NavLink>
            <NavLink
              to="/search"
              className={({ isActive }) =>
                `nav-link ms-4${isActive ? " active" : ""}`
              }
            >
              Search Through Dataset
            </NavLink>
          </div>
        </nav>
        <hr />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </SearchProvider>
    </div>
  );
}

function Home() {
  const keyFeatures = [
    { label: "User ID", description: "Unique identifier for each user." },
    { label: "Device Model", description: "Model of the user's smartphone." },
    {
      label: "Operating System",
      description: "The OS of the device (iOS or Android).",
    },
    {
      label: "App Usage Time",
      description:
        "Daily time spent on mobile applications, measured in minutes.",
    },
    {
      label: "Screen On Time",
      description: "Average hours per day the screen is active.",
    },
    {
      label: "Battery Drain",
      description: "Daily battery consumption in mAh.",
    },
    {
      label: "Number of Apps Installed",
      description: "Total apps available on the device.",
    },
    {
      label: "Data Usage",
      description: "Daily mobile data consumption in megabytes.",
    },
    { label: "Age", description: "Age of the user." },
    { label: "Gender", description: "Gender of the user (Male or Female)." },
    {
      label: "User Behavior Class",
      description:
        "Classification of user behavior based on usage patterns (1 to 5).",
    },
  ];
  return (
    <div className="container mt-5">
      <h1>User Behavior Dataset</h1>
      <p className="mb-4">
        This dataset provides a comprehensive analysis of mobile device usage
        patterns and user behavior classification. It contains 700 samples of
        user data, including metrics such as app usage time, screen-on time,
        battery drain, and data consumption. Each entry is categorized into one
        of five user behavior classes, ranging from light to extreme usage,
        allowing for insightful analysis and modeling.
      </p>
      <h2 className="mb-4">Key Features</h2>
      <ul className="mb-4">
        {keyFeatures.map((feature) => (
          <li key={feature.label}>
            {feature.label}: {feature.description}
          </li>
        ))}
      </ul>
      <a
        className="mb-3"
        href="https://www.kaggle.com/datasets/valakhorasani/mobile-device-usage-and-user-behavior-dataset?resource=download"
      >
        Sourced from the Kaggle Dataset
      </a>
    </div>
  );
}

function Search() {
  const { results } = useSearchResults();
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-4">
          <SearchMenu />
        </div>
      </div>
      <div>
        <SearchMetrics />
        <SearchResults />
      </div>
    </div>
  );
}

export default App;
