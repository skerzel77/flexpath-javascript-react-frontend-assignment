import { useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import HomePage from "./HomePage.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import SearchPage from "./SearchPage.jsx";

const navLinkClass = ({ isActive }) =>
  `nav-link${isActive ? " active" : ""}`;

function App() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const searchData = { results, setResults, isLoading, setIsLoading, error, setError };

  return (
    <div className="fst-normal">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid justify-content-start">
          <NavLink className="navbar-brand fw-bold" to="/">User Behavior Data</NavLink>
          <div className="navbar-nav flex-row gap-3">
            <NavLink className={navLinkClass} to="/search">Search Through Dataset</NavLink>
          </div>
        </div>
      </nav>
      <hr className="my-3" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage searchData={searchData} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
