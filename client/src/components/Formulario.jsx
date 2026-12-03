import { useEffect, useState } from 'react'

const GENRES = [
  'R&B', 'Rock', 'Pop', 'Hip Hop', 'Rap', 'Indie',
  'Funk', 'Sertanejo', 'Electronic', 'MPB', 'Jazz',
  'Classical', 'Fado', 'Reggae', 'Samba', 'Blues',
  'Gospel', 'Country', 'Punk', 'Metal', 'Vocaloid',
  'Game', 'ASMR', 'Forró', 'Pagode', 'Tango',
  'Salsa', 'K-Pop', 'J-Pop', 'Flamenco'
]

const EMPTY = {
  name: '',
  artist: '',
  genre: '',
  duration: ''
}

function Formulario({ onAdicionar }) {
  const [form, setForm] = useState(EMPTY)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [fileKey, setFileKey] = useState(0)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  function setField(key) {
    return (e) => {
      setForm((previous) => ({
        ...previous,
        [key]: e.target.value
      }))
    }
  }

  function handleFile(e) {
    const selectedFile = e.target.files[0]

    setFormError('')

    if (!selectedFile) {
      setFile(null)
      setPreview('')
      return
    }

    if (!['image/png', 'image/jpeg'].includes(selectedFile.type)) {
      setFormError('Only PNG and JPEG images are allowed.')
      setFile(null)
      setPreview('')
      e.target.value = ''
      return
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setFormError('The image must be 5 MB or smaller.')
      setFile(null)
      setPreview('')
      e.target.value = ''
      return
    }

    setFile(selectedFile)
    setPreview(URL.createObjectURL(selectedFile))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')

    if (
      !form.name.trim() ||
      !form.artist.trim() ||
      !form.genre ||
      form.duration === '' ||
      !Number.isFinite(Number(form.duration)) ||
      Number(form.duration) <= 0
    ) {
      setFormError('Fill in every field correctly.')
      return
    }

    const data = new FormData()

    data.append('name', form.name.trim())
    data.append('artist', form.artist.trim())
    data.append('genre', form.genre)
    data.append('duration', form.duration)

    if (file) {
      data.append('cover', file)
    }

    setSaving(true)

    try {
      await onAdicionar(data)

      setForm(EMPTY)
      setFile(null)
      setPreview('')
      setFileKey((previous) => previous + 1)
    } catch (error) {
      setFormError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="form-section">
      <h2>Add new music</h2>

      <form className="formulario" onSubmit={handleSubmit} noValidate>
        <div className="input-group">
          <label htmlFor="name">Song name</label>
          <input
            id="name"
            type="text"
            placeholder="Ex: Nights"
            value={form.name}
            onChange={setField('name')}
          />
        </div>

        <div className="input-group">
          <label htmlFor="artist">Artist</label>
          <input
            id="artist"
            type="text"
            placeholder="Ex: Frank Ocean"
            value={form.artist}
            onChange={setField('artist')}
          />
        </div>

        <div className="input-group">
          <label htmlFor="genre">Genre</label>

          <select
            id="genre"
            value={form.genre}
            onChange={setField('genre')}
          >
            <option value="">Select a genre</option>

            {GENRES.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="duration">Duration (seconds)</label>
          <input
            id="duration"
            type="number"
            min="1"
            placeholder="Ex: 307"
            value={form.duration}
            onChange={setField('duration')}
          />
        </div>

        <div className="input-group upload">
          <label htmlFor="cover">Album cover (optional)</label>

          <div className="upload-row">
            <div className="upload-preview">
              {preview
                ? <img src={preview} alt="Selected cover preview" />
                : <span>♪</span>}
            </div>

            <input
              key={fileKey}
              id="cover"
              type="file"
              accept="image/png,image/jpeg"
              className="file-input"
              onChange={handleFile}
            />

            <label htmlFor="cover" className="upload-btn">
              {file ? 'Change image' : 'Choose image'}
            </label>

            <span className="file-name">
              {file ? file.name : 'PNG or JPEG, up to 5 MB'}
            </span>
          </div>
        </div>

        <div className="form-footer">
          <p className="form-error" role="alert">
            {formError}
          </p>

          <button
            type="submit"
            className="btn-submit"
            disabled={saving}
          >
            {saving ? 'Saving…' : 'Add song'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default Formulario