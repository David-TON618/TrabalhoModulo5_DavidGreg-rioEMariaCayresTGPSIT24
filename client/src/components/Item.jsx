
function Item({ musica }) {
  return (
    <div className="music-card">
      <img
        src={musica.cover}
        alt={`Album cover for ${musica.name}`}
        className="music-cover"
      />

      <div className="music-info">
        <h3>{musica.name}</h3>
        <p>{musica.artist}</p>

        <div className="music-details">
          <span>{musica.genre}</span>
          <span>
            {Math.floor(musica.duration / 60)}:
            {String(musica.duration % 60).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  )
}

export default Item
