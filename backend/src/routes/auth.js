import { Router } from 'express'
import { createOtp, verifyOtpAndConsume } from '../store/otp.js'
import { findUserById, findUserByMobile, createUser } from '../store/users.js'
import { signJwt, verifyJwt } from '../utils/jwt.js'

const router = Router()

const COOKIE_NAME = process.env.COOKIE_NAME || 'tfip_token'
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d'

function setAuthCookie(res, token) {
    const isProd = process.env.NODE_ENV === 'production'
    const cookieDomain = process.env.COOKIE_DOMAIN || undefined
    res.cookie(COOKIE_NAME, token, {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none' : 'lax',
        domain: cookieDomain,
        path: '/',
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    })
}

function mobileDigits(m) { return String(m || '').replace(/\D/g, '') }

function validateSendOtp({ mobile }) {
    const digits = mobileDigits(mobile)
    if (digits.length < 8 || digits.length > 15) return 'Enter a valid mobile number.'
    return ''
}

function validateRegister({ name, mobile, location, otp }) {
    if (!name || String(name).trim().length < 2) return 'Please enter your full name.'
    const mErr = validateSendOtp({ mobile })
    if (mErr) return mErr
    if (!location || String(location).trim().length < 2) return 'Enter your location.'
    const dOtp = String(otp || '').replace(/\D/g, '')
    if (dOtp.length !== 6) return 'Enter the valid 6-digit OTP.'
    return ''
}

function validateLogin({ mobile, otp }) {
    const mErr = validateSendOtp({ mobile })
    if (mErr) return mErr
    const dOtp = String(otp || '').replace(/\D/g, '')
    if (dOtp.length !== 6) return 'Enter the 6-digit OTP.'
    return ''
}

router.post('/send-otp', async (req, res) => {
    const { mobile } = req.body || {}
    const err = validateSendOtp({ mobile })
    if (err) return res.status(400).json({ error: err })
    const digits = mobileDigits(mobile)
    const code = await createOtp(digits)
    const isDev = process.env.NODE_ENV !== 'production'
    if (isDev) console.log(`[DEV] OTP for ${digits}: ${code}`)
    return res.json({ success: true, message: 'OTP sent.' })
})

router.post('/register', async (req, res) => {
    const { name, mobile, location, otp } = req.body || {}
    const err = validateRegister({ name, mobile, location, otp })
    if (err) return res.status(400).json({ error: err })
    const digits = mobileDigits(mobile)
    const ok = await verifyOtpAndConsume(digits, String(otp))
    if (!ok) return res.status(401).json({ error: 'Invalid or expired OTP.' })
    const existing = await findUserByMobile(digits)
    if (existing) return res.status(409).json({ error: 'Mobile already registered.' })
    const user = await createUser({ name: String(name).trim(), mobile: digits, location: String(location).trim() })
    const token = await signJwt({ sub: user.id }, { expiresIn: JWT_EXPIRES })
    setAuthCookie(res, token)
    return res.json({ token, user })
})

router.post('/login', async (req, res) => {
    const { mobile, otp } = req.body || {}
    const err = validateLogin({ mobile, otp })
    if (err) return res.status(400).json({ error: err })
    const digits = mobileDigits(mobile)
    const ok = await verifyOtpAndConsume(digits, String(otp))
    if (!ok) return res.status(401).json({ error: 'Invalid or expired OTP.' })
    const user = await findUserByMobile(digits)
    if (!user) return res.status(404).json({ error: 'No account found. Please register.' })
    const token = await signJwt({ sub: user.id }, { expiresIn: JWT_EXPIRES })
    setAuthCookie(res, token)
    return res.json({ token, user })
})

router.get('/me', async (req, res) => {
    try {
        const auth = req.headers.authorization || ''
        const bearer = auth.startsWith('Bearer ')
        const token = bearer ? auth.slice(7) : (req.cookies?.[COOKIE_NAME])
        if (!token) return res.status(401).json({ error: 'Unauthorized' })
        const payload = await verifyJwt(token)
        const user = await findUserById(payload.sub)
        if (!user) return res.status(401).json({ error: 'Unauthorized' })
        return res.json(user)
    } catch (e) {
        return res.status(401).json({ error: 'Unauthorized' })
    }
})

router.post('/logout', (req, res) => {
    const isProd = process.env.NODE_ENV === 'production'
    const cookieDomain = process.env.COOKIE_DOMAIN || undefined
    res.clearCookie(COOKIE_NAME, { httpOnly: true, secure: isProd, sameSite: isProd ? 'none' : 'lax', domain: cookieDomain, path: '/' })
    return res.json({ success: true })
})

export default router
