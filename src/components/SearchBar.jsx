function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-container">
      <label htmlFor="recipe-search">Search recipes</label>

      <input
        id="recipe-search"
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search by name, cuisine, category, or ingredient..."
      />
    </div>
  );
}

export default SearchBar;