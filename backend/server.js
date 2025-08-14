import express from 'express'
import cors from 'cors'
import path from 'path'

import { bugRoutes } from './api/bug/bug.routes.js'
import { userRoutes } from './api/user/user.routes.js'

const app = express()

const corsOptions = {
  origin: [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
  ],
  credentials: true,
}
// Express Config
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static('public'))
app.set('query parser', 'extended')

//*Routes
app.use('/api/bug', bugRoutes)
app.use('/api/user', userRoutes)

app.get('/*all', (req, res) => {
  res.sendFile(path.resolve('public/index.html'))
})

const port = 3030
app.listen(port, () =>
  console.log(`Server listening on port http://127.0.0.1:${port}/`)
)
