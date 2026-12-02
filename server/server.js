const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

const filePath = path.join(__dirname, 'musicas.json')

let musicas = JSON.parse(fs.readFileSync(filePath, 'utf-8'))

function save() {
  fs.writeFileSync(filePath, JSON.stringify(musicas, null, 2))
}

app.get('/api/musicas', (req, res) => {
  res.json(musicas)
})

app.listen(PORT, () => {
  console.log(`Music API running on http://localhost:${PORT}`)
})