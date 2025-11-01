import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { nanoid } from 'nanoid'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const dataDir = path.join(__dirname, '..', '..', 'data')
const usersFile = path.join(dataDir, 'users.json')

function ensureDataFile() {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
    if (!fs.existsSync(usersFile)) fs.writeFileSync(usersFile, '[]', 'utf-8')
}

function readAll() {
    ensureDataFile()
    const raw = fs.readFileSync(usersFile, 'utf-8')
    try { return JSON.parse(raw) } catch { return [] }
}

function writeAll(users) {
    ensureDataFile()
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), 'utf-8')
}

export async function findUserByMobile(mobile) {
    const users = readAll()
    return users.find(u => u.mobile === mobile) || null
}

export async function findUserById(id) {
    const users = readAll()
    return users.find(u => u.id === id) || null
}

export async function createUser({ name, mobile, location }) {
    const users = readAll()
    const user = { id: nanoid(), name, mobile, location, createdAt: new Date().toISOString() }
    users.push(user)
    writeAll(users)
    return user
}
