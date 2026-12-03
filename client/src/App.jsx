import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API = 'http://localhost:3000/api/musicas'
const GENRES = ['R&B', 'Rock', 'Pop', 'Hip Hop', 'Rap', 'Indie', 'Funk', 'Sertanejo', 'Eletrônica', 'MPB', 'Jazz', 'Clássica','Fado','Reggae','Samba','Blues','Gospel','Country','Punk','Metal','Vocaloid','Game','Asmr','Forró','Pagode','Tango','Salsa','K-Pop','J-Pop','Flamenco']
const EXTS = ['jpg', 'png', 'jpeg', 'webp']
const EMPTY = { name: '', artist: '', genre: '', duration: '' }

// "Slow Dancing in the Dark" -> "slow-dancing-in-the-dark"
const slug = (text = '') =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

// Cor da capa de reserva, gerada a partir do nome
const hueOf = (text = '') =>
  [...text].reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) % 360, 7)

const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

function Cover({ name, image }) {
  const [attempt, setAttempt] = useState(0)
  const h = hueOf(name)

  // 1º: campo "cover" guardado no servidor (upload)
  // 2º: /covers/<nome-da-musica>.jpg|png|jpeg|webp
  const candidates = [
    ...(image ? [image] : []),
    ...EXTS.map((ext) => `/covers/${slug(name)}.${ext}`),
  ]
  const src = candidates[attempt] ?? null

  return (
    <div className="cover" style={{ '--h1': h, '--h2': (h + 65) % 360 }}>
      <div className="disc" aria-hidden="true" />
      <div className="art">
        <span>{name.charAt(0)}</span>
        {src && (
          <img
            key={src}
            src={src}
            alt={`Cover of ${name}`}
            onError={() => setAttempt((a) => a + 1)}
          />
        )}
      </div>
    </div>
  )
}

function App() {
  const [musicas, setMusicas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All')

  // Upload da capa
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [fileKey, setFileKey] = useState(0)

  const [liked, setLiked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('liked')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('liked', JSON.stringify(liked))
  }, [liked])

  // Liberta a pré-visualização antiga da memória
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  useEffect(() => {
    fetch(API)
      .then((r) => {
        if (!r.ok) throw new Error('Could not load your music. Is the server running?')
        return r.json()
      })
      .then((data) => setMusicas(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const toggleLike = (id) =>
    setLiked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  async function handleDelete(m) {
    if (!window.confirm(`Delete "${m.name}"?`)) return
    try {
      const res = await fetch(`${API}/${m.id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      setMusicas((prev) => prev.filter((x) => x.id !== m.id))
      setLiked((prev) => prev.filter((x) => x !== m.id))
    } catch {
      alert('Could not delete the song. Is the server updated and restarted?')
    }
  }

  const setField = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  function handleFile(e) {
    const f = e.target.files[0]
    setFormError('')
    if (!f) {
      setFile(null)
      setPreview('')
      return
    }
    if (!['image/png', 'image/jpeg'].includes(f.type)) {
      setFormError('Only PNG and JPEG images are allowed.')
      e.target.value = ''
      return
    }
    if (f.size > 5 * 1024 * 1024) {
      setFormError('The image must be 5 MB or smaller.')
      e.target.value = ''
      return
    }
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    if (!form.name.trim() || !form.artist.trim() || !form.genre || !form.duration) {
      setFormError('Fill in every field to add the song.')
      return
    }
    setSaving(true)
    try {
      const data = new FormData()
      data.append('name', form.name.trim())
      data.append('artist', form.artist.trim())
      data.append('genre', form.genre)
      data.append('duration', form.duration)
      if (file) data.append('cover', file)

      // Sem "Content-Type": o browser define-o sozinho para ficheiros
      const res = await fetch(API, { method: 'POST', body: data })
      if (!res.ok) throw new Error()
      const created = await res.json()
      setMusicas((prev) => [created, ...prev])
      setForm(EMPTY)
      setFile(null)
      setPreview('')
      setFileKey((k) => k + 1) // limpa o campo do ficheiro
    } catch {
      setFormError('Could not save the song. Try again.')
    } finally {
      setSaving(false)
    }
  }

  const genres = useMemo(
    () => ['All', 'Liked', ...new Set([...GENRES, ...musicas.map((m) => m.genre).filter(Boolean)])],
    [musicas]
  )

  const visible = musicas.filter((m) => {
    const matchGenre =
      genre === 'All' || (genre === 'Liked' ? liked.includes(m.id) : m.genre === genre)
    const q = query.trim().toLowerCase()
    const matchQuery = !q || m.name.toLowerCase().includes(q) || m.artist.toLowerCase().includes(q)
    return matchGenre && matchQuery
  })

  const totalMinutes = Math.round(musicas.reduce((sum, m) => sum + (m.duration || 0), 0) / 60)

  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>Music Collection</h1>
          <p className="description">Your music, all in one place.</p>
        </div>
        <dl className="stats">
          <div>
            <dd>{musicas.length}</dd>
            <dt>tracks</dt>
          </div>
          <div>
            <dd>{totalMinutes}</dd>
            <dt>minutes</dt>
          </div>
        </dl>
      </header>

      <section className="form-section">
        <h2>Add new music</h2>
        <form className="formulario" onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label htmlFor="name">Song name</label>
            <input id="name" type="text" placeholder="Ex: Nights" value={form.name} onChange={setField('name')} />
          </div>
          <div className="input-group">
            <label htmlFor="artist">Artist</label>
            <input id="artist" type="text" placeholder="Ex: Frank Ocean" value={form.artist} onChange={setField('artist')} />
          </div>
          <div className="input-group">
            <label htmlFor="genre">Genre</label>
            <select id="genre" value={form.genre} onChange={setField('genre')}>
              <option value="">Select a genre</option>
              {GENRES.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label htmlFor="duration">Duration (seconds)</label>
            <input id="duration" type="number" min="1" placeholder="Ex: 307" value={form.duration} onChange={setField('duration')} />
          </div>

          <div className="input-group upload">
            <label htmlFor="cover">Album cover (optional)</label>
            <div className="upload-row">
              <div className="upload-preview">
                {preview ? <img src={preview} alt="Selected cover preview" /> : <span>♪</span>}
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
              <span className="file-name">{file ? file.name : 'PNG or JPEG, up to 5 MB'}</span>
            </div>
          </div>

          <div className="form-footer">
            <p className="form-error" role="alert">{formError}</p>
            <button type="submit" className="btn-submit" disabled={saving}>
              {saving ? 'Saving…' : 'Add song'}
            </button>
          </div>
        </form>
      </section>

      <section>
        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filter by genre">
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
          <input
            className="search"
            type="search"
            placeholder="Search by song or artist"
            aria-label="Search by song or artist"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {loading && <p className="state">Loading your music…</p>}
        {error && <p className="state error">{error}</p>}
        {!loading && !error && visible.length === 0 && (
          <p className="state">
            {musicas.length === 0 ? 'No songs yet. Add your first one above.' : 'No songs match your filters.'}
          </p>
        )}

        <div className="music-grid">
          {!loading &&
            !error &&
            visible.map((m) => {
              const isLiked = liked.includes(m.id)
              return (
                <article key={m.id} className="card-musica">
                  <Cover name={m.name} image={m.cover} />

                  <button
                    type="button"
                    className={`like ${isLiked ? 'on' : ''}`}
                    onClick={() => toggleLike(m.id)}
                    aria-pressed={isLiked}
                    aria-label={isLiked ? `Remove ${m.name} from liked` : `Like ${m.name}`}
                  >
                    {isLiked ? '♥' : '♡'}
                  </button>

                  <button
                    type="button"
                    className="delete"
                    onClick={() => handleDelete(m)}
                    aria-label={`Delete ${m.name}`}
                  >
                    ✕
                  </button>

                  <h3 className="card-nome" title={m.name}>{m.name}</h3>
                  <p className="card-artista">{m.artist}</p>
                  <div className="card-footer">
                    <span className="card-genero">{m.genre}</span>
                    <span className="card-duracao">{formatTime(m.duration)}</span>
                  </div>
                </article>
              )
            })}
        </div>
      </section>
    </main>
  )
}

export default App