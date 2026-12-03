function Pesquisa({ query, setQuery }) {
  return (
    <input
      className="search"
      type="search"
      placeholder="Search by song or artist"
      aria-label="Search by song or artist"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  )
}

export default Pesquisa