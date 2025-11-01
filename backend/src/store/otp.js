const EXP_MIN = Number(process.env.OTP_EXP_MINUTES || 5)

// In-memory OTP store: { mobile: { code, exp: timestamp } }
const store = new Map()

function random6() { return String(Math.floor(100000 + Math.random() * 900000)) }

export async function createOtp(mobile) {
    const code = random6()
    const exp = Date.now() + EXP_MIN * 60 * 1000
    store.set(mobile, { code, exp })
    return code
}

export async function verifyOtpAndConsume(mobile, code) {
    const entry = store.get(mobile)
    if (!entry) return false
    if (Date.now() > entry.exp) { store.delete(mobile); return false }
    const isValid = String(entry.code) === String(code).replace(/\D/g, '')
    if (isValid) store.delete(mobile)
    return isValid
}
