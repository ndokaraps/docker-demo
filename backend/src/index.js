const express = require('express')
const cors = require('cors')
require('dotenv').config()

const { initDb } = require('./db')
const routes = require('./routes')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use('/api', routes)

const start = async () => {
    await initDb()
    app.listen(PORT, () => {
        console.log(`Backend running on port ${PORT}`)
    })
}

start()