
import { useEffect, useState } from 'react'
import Formulario from './components/Formulario'
import Item from './components/Item'
import './App.css'

function App() {
  const [musicas, setMusicas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  function adicionarMusica(novaMusica) {
  setMusicas(musicas => [...musicas, novaMusica])
}

  useEffect(() => {
    fetch('http://localhost:3000/api/musicas')
      .then(response => {
        if (!response.ok) {
          throw new Error('Erro ao carregar músicas')
        }

        return response.json()
      })
      .then(data => {
        setMusicas(data)
        setLoading(false)
      })
      .catch(error => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  return (
    <main className="container">
      <header className="header">
        <div>
          <p className="subtitle">YOUR PERSONAL LIBRARY</p>
          <h1>Music Collection</h1>
          <p className="description">
            Your music, all in one place.
          </p>
        </div>

        <span className="song-count">
          {musicas.length} TRACKS
        </span>
      </header>

      <Formulario onAdicionar={adicionarMusica} />

      <section className="music-grid">
        {loading && <p>Loading music...</p>}
        {error && <p>{error}</p>}

        {!loading && !error && musicas.map(musica => (
          <Item key={musica.id} musica={musica} />
        ))}
      </section>
    </main>
  )
}

export default App
