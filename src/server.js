import express from 'express'

const app = express()
const port = 3333

app.use(express.json())

app.get('/', (req, res) => {
  res.status(200).json({
    message: "Olá, mundo. Estou utilizando IA do Google"
  })
})

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`)
})