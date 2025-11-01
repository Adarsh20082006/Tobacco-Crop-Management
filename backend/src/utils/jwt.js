import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET || 'dev_secret_change_me'

export function signJwt(payload, options = {}) {
    return new Promise((resolve, reject) => {
        jwt.sign(payload, SECRET, options, (err, token) => {
            if (err) return reject(err)
            resolve(token)
        })
    })
}

export function verifyJwt(token) {
    return new Promise((resolve, reject) => {
        jwt.verify(token, SECRET, (err, decoded) => {
            if (err) return reject(err)
            resolve(decoded)
        })
    })
}
