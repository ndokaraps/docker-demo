const express = require('express')
const router = express.Router()
const { pool } = require('./db')

router.get('/health', (req, res) => {
    res.json({ status: 'ok' })
})

router.get('/items', async (req, res) => {
    const result = await pool.query('SELECT * FROM items ORDER BY created_at DESC')
    res.json(result.rows)
})

router.post('/items', async (req, res) => {
    const { text } = req.body
    if (!text) return res.status(400).json({ error: 'text is required' })
    const result = await pool.query(
        'INSERT INTO items (text) VALUES ($1) RETURNING *',
        [text]
    )
    res.status(201).json(result.rows[0])
})

router.delete('/items/:id', async (req, res) => {
    const { id } = req.params
    await pool.query('DELETE FROM items WHERE id = $1', [id])
    res.status(204).send()
})

module.exports = router