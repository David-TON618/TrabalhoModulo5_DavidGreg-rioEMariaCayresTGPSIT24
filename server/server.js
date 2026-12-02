const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
const multer = require('multer')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())


const filePath = path.join(__dirname, 'musicas.json')

const coversPath = path.join(__dirname, '../client/public/covers')

app.use('/covers', express.static(coversPath))

if (!fs.existsSync(coversPath)) {
  fs.mkdirSync(coversPath, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, coversPath)
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}${path.extname(file.originalname).toLowerCase()}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'image/png' || file.mimetype === 'image/jpeg') {
      cb(null, true)
    } else {
      cb(new Error('Only PNG and JPEG images are allowed'))
    }
  }
})

let musicas = JSON.parse(fs.readFileSync(filePath, 'utf-8'))

function save() {
  fs.writeFileSync(filePath, JSON.stringify(musicas, null, 2))
}

app.get('/api/musicas', (req, res) => {
  res.json(musicas)
})

app.post('/api/musicas', upload.single('cover'), (req, res) => {
  const { name, artist, genre, duration } = req.body

  if (
    !name || !name.trim() ||
    !artist || !artist.trim() ||
    !genre ||
    duration === undefined ||
    duration === '' ||
    !Number.isFinite(Number(duration)) ||
    Number(duration) < 0
  ) {
    return res.status(400).json({
      error: 'Please fill in all fields correctly.'
    })
  }

  const novaMusica = {
    id: musicas.length > 0
      ? Math.max(...musicas.map(musica => musica.id)) + 1
      : 1,
    name,
    artist,
    genre,
    duration: Number(duration),
    cover: req.file ? `/covers/${req.file.filename}` : ''
  }

  musicas.push(novaMusica)

  save()

  res.status(201).json(novaMusica)
})
app.delete('/api/musicas/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = musicas.findIndex((musica) => musica.id === id)

  if (index === -1) {
    return res.status(404).json({ error: 'Song not found.' })
  }

  const [removida] = musicas.splice(index, 1)
  save()

  // Apaga o ficheiro da capa, mas só se foi enviado por upload
  // (nome só com números, como 1796245620913.png), para não
  // apagar capas como nights.jpg que são tuas
  if (removida.cover) {
    const file = path.basename(removida.cover)
    if (/^\d+\.(png|jpe?g)$/.test(file)) {
      fs.unlink(path.join(coversPath, file), () => {})
    }
  }

  res.status(204).end()
})
app.listen(PORT, () => {
  console.log(`Music API running on http://localhost:${PORT}`)
})