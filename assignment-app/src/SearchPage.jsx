import SearchResults from "./SearchResults.jsx";
import SearchMetrics from "./SearchMetrics.jsx";

const filterTypeOptions = ["model", "gender", "operatingSystem", "behaviorclass"];

function validateSearchData(props, propertyName, componentName) {
  const searchData = props[propertyName];
  const hasValidState = searchData
    && Array.isArray(searchData.results)
    && typeof searchData.setResults === "function"
    && typeof searchData.isLoading === "boolean"
    && typeof searchData.setIsLoading === "function"
    && typeof searchData.error === "string"
    && typeof searchData.setError === "function";

  if (hasValidState) {
    return null;
  }
  return new Error(`${componentName} expected ${propertyName} to contain search state.`);
}

function SearchPage({ searchData }) {
  const {
    results,
    setResults,
    isLoading,
    setIsLoading,
    error,
    setError,
  } = searchData;

  async function handleSearch(event) {
    event.preventDefault();
    const searchParams = new URLSearchParams(new FormData(event.currentTarget));
    setResults([]);
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(`/api/data/search?${searchParams.toString()}`);
      if (!response.ok) {
        throw new Error(`Search request failed with status ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("The search response was not a list of records.");
      }
      setResults(data);
    } catch (searchError) {
      setError(searchError instanceof Error ? searchError.message : "Unable to search the dataset.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="container py-4">
      <form onSubmit={handleSearch}>
        <div className="mb-4">
          <label className="form-label" htmlFor="filterType">
            Select data point to filter search by
          </label>
          <div className="col-3 col-xl-2">
            <select className="form-select" id="filterType" name="filterType" defaultValue="model">
              {filterTypeOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-5 col-xl-4 mb-3">
          <input
            className="form-control"
            id="keyword"
            name="keyword"
            type="text"
            placeholder="Search by Keyword"
          />
        </div>
        <div className="col-5 col-xl-4">
          <input
            className="form-control fw-semibold text-center"
            type="submit"
            value="Search"
          />
        </div>
      </form>
      {isLoading && <p className="mt-3 text-start">Loading...</p>}
      {!isLoading && (
        <>
          {error && <p className="mt-4 text-danger" role="alert">{error}</p>}
          {!error && (
            <p className="mt-4">
              {results.length > 0 ? `Displaying ${results.length} Records` : "No Records To Display"}
            </p>
          )}
        </>
      )}
      <SearchMetrics results={results} />
      {isLoading && <p className="mt-4 text-start">Loading Records ...</p>}
      {!isLoading && <SearchResults results={results} />}
    </main>
  );
}

SearchPage.propTypes = { searchData: validateSearchData };

export default SearchPage;