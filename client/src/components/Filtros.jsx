function Filtros({
  genres,
  genre,
  setGenre,
  sort,
  setSort
}) {
  return (
    <>
      <div
        className="chips"
        role="group"
        aria-label="Filter by genre"
      >
        {genres.map((g) => (
          <button
            key={g}
            type="button"
            className={`chip ${g === genre ? 'active' : ''}`}
            aria-pressed={g === genre}
            onClick={() => setGenre(g)}
          >
            {g === 'Liked' ? '♥ Liked' : g}
          </button>
        ))}
      </div>

      <select
        className="sort"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        aria-label="Sort songs"
      >
        <option value="newest">Recently added</option>
        <option value="az">Name (A–Z)</option>
        <option value="za">Name (Z–A)</option>
        <option value="shortest">Shortest duration</option>
        <option value="longest">Longest duration</option>
      </select>
    </>
  )
}

export default Filtros