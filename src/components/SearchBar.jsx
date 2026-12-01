
function SearchBar({ search, setSearch }) {
  return (
    <input
      className="w-full border p-3 rounded-lg mb-5"
      placeholder="Search notes..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;
