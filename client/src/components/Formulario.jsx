
import { useState } from 'react'

function Formulario({ onAdicionar }) {
  const [name, setName] = useState('')
  const [artist, setArtist] = useState('')
  const [genre, setGenre] = useState('')
  const [duration, setDuration] = useState('')
  const [cover, setCover] = useState(null)

  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    setFormError('')
    setSubmitting(true)

    const formData = new FormData()

    formData.append('name', name)
    formData.append('artist', artist)
    formData.append('genre', genre)
    formData.append('duration', duration)

    if (cover) {
      formData.append('cover', cover)
    }

    try {
      const response = await fetch('http://localhost:3000/api/musicas', {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error)
      }

      onAdicionar(data)

      setName('')
      setArtist('')
      setGenre('')
      setDuration('')
      setCover(null)
      e.target.reset()

    } catch (error) {
      setFormError(error.message)
    } finally {
      setSubmitting(false)
    }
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

        {formError && <p>{formError}</p>}

        <button
          type="submit"
          className="add-button"
          disabled={submitting}
        >
          {submitting ? 'Adding...' : 'Add song'}
        </button>
      </form>
    </section>
  )
}

export default Formulario
