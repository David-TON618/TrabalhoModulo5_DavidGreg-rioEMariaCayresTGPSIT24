import { useEffect, useMemo, useState } from 'react'

import './App.css'

import Formulario from './components/Formulario'
import Item from './components/Item'
import Pesquisa from './components/Pesquisa'
import Filtros from './components/Filtros'
import Estatisticas from './components/Estatisticas'

const API = 'http://localhost:3000/api/musicas'

const GENRES = [
  'R&B', 'Rock', 'Pop', 'Hip Hop', 'Rap', 'Indie',
  'Funk', 'Sertanejo', 'Electronic', 'MPB', 'Jazz',
  'Clássica', 'Fado', 'Reggae', 'Samba', 'Blues',
  'Gospel', 'Country', 'Punk', 'Metal', 'Vocaloid',
  'Game', 'ASMR', 'Forró', 'Pagode', 'Tango',
  'Salsa', 'K-Pop', 'J-Pop', 'Flamenco'
]

function App() {
  const [musicas, setMusicas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All')
  const [sort, setSort] = useState('newest')

  const [liked, setLiked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('liked')) || []
    } catch {
      return []
    }
  })

  // Save liked songs in localStorage
  useEffect(() => {
    localStorage.setItem('liked', JSON.stringify(liked))
  }, [liked])

  // Load songs from the backend
  useEffect(() => {
    fetch(API)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load your music. Is the server running?')
        }

        return response.json()
      })
      .then((data) => {
        setMusicas(data)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  // Add a new song
  async function adicionarMusica(data) {
    const response = await fetch(API, {
      method: 'POST',
      body: data
    })

    if (!response.ok) {
      throw new Error('Could not save the song. Try again.')
    }

    const novaMusica = await response.json()

    setMusicas((previous) => [novaMusica, ...previous])
  }

  // Delete a song
  async function apagarMusica(musica) {
    if (!window.confirm(`Delete "${musica.name}"?`)) {
      return
    }

    try {
      const response = await fetch(`${API}/${musica.id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error()
      }

      setMusicas((previous) =>
        previous.filter((m) => m.id !== musica.id)
      )

      setLiked((previous) =>
        previous.filter((id) => id !== musica.id)
      )
    } catch {
      alert('Could not delete the song. Is the server running?')
    }
  }

  // Like or unlike a song
  function toggleLike(id) {
    setLiked((previous) => {
      if (previous.includes(id)) {
        return previous.filter((item) => item !== id)
      }

      return [...previous, id]
    })
  }

  // Create the available genre filters
  const genres = useMemo(() => {
    return [
      'All',
      'Liked',
      ...new Set([
        ...GENRES,
        ...musicas.map((musica) => musica.genre).filter(Boolean)
      ])
    ]
  }, [musicas])

  // Search and filter songs
  const visible = musicas.filter((musica) => {
    const matchGenre =
      genre === 'All' ||
      (genre === 'Liked'
        ? liked.includes(musica.id)
        : musica.genre === genre)

    const search = query.trim().toLowerCase()

    const matchQuery =
      !search ||
      musica.name.toLowerCase().includes(search) ||
      musica.artist.toLowerCase().includes(search)

    return matchGenre && matchQuery
  })

  // Sort songs
  const sortedMusicas = [...visible].sort((a, b) => {
    if (sort === 'az') {
      return a.name.localeCompare(b.name)
    }

    if (sort === 'za') {
      return b.name.localeCompare(a.name)
    }

    if (sort === 'shortest') {
      return a.duration - b.duration
    }

    if (sort === 'longest') {
      return b.duration - a.duration
    }

    return b.id - a.id
  })

  return (
    <main className="container">

      <header className="header">
        <div>
          <h1>Music Collection</h1>
          <p className="description">
            Your music, all in one place.
          </p>
        </div>

        <Estatisticas musicas={musicas} />
      </header>

      <Formulario onAdicionar={adicionarMusica} />

      <section>
        <div className="toolbar">
  <Filtros
    genres={genres}
    genre={genre}
    setGenre={setGenre}
    sort={sort}
    setSort={setSort}
  />

  <Pesquisa
    query={query}
    setQuery={setQuery}
  />
</div>

        {loading && (
          <p className="state">Loading your music…</p>
        )}

        {error && (
          <p className="state error">{error}</p>
        )}

        {!loading && !error && sortedMusicas.length === 0 && (
          <p className="state">
            {musicas.length === 0
              ? 'No songs yet. Add your first one above.'
              : 'No songs match your filters.'}
          </p>
        )}

        {!loading && !error && (
          <p className="result-count">
            A mostrar {sortedMusicas.length} de {musicas.length} músicas
          </p>
        )}

        <div className="music-grid">
          {!loading && !error && sortedMusicas.map((musica) => (
            <Item
              key={musica.id}
              musica={musica}
              isLiked={liked.includes(musica.id)}
              onLike={toggleLike}
              onDelete={apagarMusica}
            />
          ))}
        </div>
      </section>

    </main>
  )
}

export default App