function Estatisticas({ musicas }) {
  const totalMinutes = Math.round(
    musicas.reduce(
      (sum, musica) => sum + (Number(musica.duration) || 0),
      0
    ) / 60
  )

  return (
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
  )
}

export default Estatisticas