function SearchBar({ search, onChange, onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={search}
        placeholder="Enter location..."
        onChange={onChange}
      />
      <button onClick={onSearch}>
        <i className="fa-solid fa-magnifying-glass"></i>
      </button>
    </div>
  );
}

export default SearchBar;
