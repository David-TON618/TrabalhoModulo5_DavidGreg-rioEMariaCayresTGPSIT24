import Cover from './Cover'
import formatTime from '../utils/formatTime'

function Item({ musica, isLiked, onLike, onDelete }) {
  return (
    <article className="card-musica">
      <Cover name={musica.name} image={musica.cover} />

      <button
        type="button"
        className={`like ${isLiked ? 'on' : ''}`}
        onClick={() => onLike(musica.id)}
        aria-pressed={isLiked}
        aria-label={isLiked ? `Remove ${musica.name} from liked` : `Like ${musica.name}`}
      >
        {isLiked ? '♥' : '♡'}
      </button>

      <button
        type="button"
        className="delete"
        onClick={() => onDelete(musica)}
        aria-label={`Delete ${musica.name}`}
      >
        ✕
      </button>

      <h3 className="card-nome" title={musica.name}>
        {musica.name}
      </h3>

      <p className="card-artista">{musica.artist}</p>

      <div className="card-footer">
        <span className="card-genero">{musica.genre}</span>
        <span className="card-duracao">
          {formatTime(musica.duration)}
        </span>
      </div>
    </article>
  )
}

export default Item