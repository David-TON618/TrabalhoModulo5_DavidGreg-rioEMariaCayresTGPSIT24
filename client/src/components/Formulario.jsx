
import { useState } from 'react'

function Formulario( {onAdicionar} ) {
  const [name, setName] = useState('')
  const [artist, setArtist] = useState('')
  const [genre, setGenre] = useState('')
  const [duration, setDuration] = useState('')
  const [cover, setCover] = useState(null)

  

 function handleSubmit(e) {
  e.preventDefault()

  const novaMusica = {
    id: Date.now(),
    name,
    artist,
    genre,
    duration: Number(duration),
    cover: cover ? URL.createObjectURL(cover) : ''
  }

  onAdicionar(novaMusica)
}

  return (
    <section className="add-music">
      <h2>Add new music</h2>

      <form className="music-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Song name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="artist">Artist</label>
          <input
            id="artist"
            type="text"
            value={artist}
            onChange={e => setArtist(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="genre">Genre</label>
          <select
            id="genre"
            value={genre}
            onChange={e => setGenre(e.target.value)}
          >
            <option value="">Select a genre</option>
            <option value="Pop">Pop</option>
            <option value="Rap">Rap</option>
            <option value="R&B">R&B</option>
            <option value="Rock">Rock</option>
            <option value="Electronic">Electronic</option>
            <option value="Jazz">Jazz</option>
            <option value="Classical">Classical</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="duration">Duration (seconds)</label>
          <input
            id="duration"
            type="number"
            min="0"
            value={duration}
            onChange={e => setDuration(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="cover">Album cover (PNG or JPEG)</label>
          <input
            id="cover"
            type="file"
            accept="image/png, image/jpeg"
            onChange={e => setCover(e.target.files[0])}
          />
        </div>

        {cover && (
          <div className="cover-preview">
            <p>Cover preview:</p>
            <img
              src={URL.createObjectURL(cover)}
              alt="Selected album cover"
              width="120"
            />
          </div>
        )}

        <button type="submit" className="add-button">
          Add song
        </button>
      </form>
    </section>
  )
}

export default Formulario
