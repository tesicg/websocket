import express from 'express'
import http from 'http'
import { WebSocketServer, WebSocket } from 'ws'
import fs from 'fs/promises'
import chokidar from 'chokidar'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const app = express()
const server = http.createServer(app)
const wss = new WebSocketServer({ server })

const PORT = 3000

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const DB_PATH = join(__dirname, 'db.json')

console.log('Database path:', DB_PATH)

let dbData = {}

async function readDB() {
    try {
        const data = await fs.readFile(DB_PATH, 'utf-8')
        dbData = JSON.parse(data)
        return dbData
    } catch (error) {
        console.error('Error reading database:', error)
        return {}
    }
}

function broadcast(data) {
    const message = JSON.stringify(data)
    console.log('Broadcasting update:', message)
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message)
        }
    })
}

// Watch for changes in the db.json file
const watcher = chokidar.watch(DB_PATH, {
    persistent: true,
})

watcher.on('change', async (path) => {
    console.log(`File ${path} has been changed`)
    const newData = await readDB()
    broadcast({ type: 'db-update', payload: newData })
})

wss.on('connection', async (ws) => {
    console.log('Client connected')

    // Send initial data on connection
    const initialData = await readDB()
    ws.send(JSON.stringify({ type: 'initial-data', payload: initialData }))

    ws.on('message', (message) => {
        console.log('received: %s', message)
    })

    ws.on('close', () => {
        console.log('Client disconnected')
    })

    ws.on('error', (error) => {
        console.error('WebSocket error:', error)
    })
})

server.listen(PORT, async () => {
    await readDB() // Initial read
    console.log(`Server is listening on http://localhost:${PORT}`)
})
