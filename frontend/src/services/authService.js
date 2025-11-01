import api from './apiClient'
import { env } from '../config/env'

const MOCK_OTP = '123456'

function delay(ms) { return new Promise(res => setTimeout(res, ms)) }

async function mockSendOtp(mobile) {
    await delay(600)
    localStorage.setItem('tfip_last_mobile', mobile)
    // In a real app, you'd NOT store OTP. This is only for mock/testing.
    localStorage.setItem('tfip_mock_otp', MOCK_OTP)
    return { success: true, message: 'OTP sent (mock). Use 123456.' }
}

async function mockVerifyAndLogin(mobile, otp) {
    await delay(600)
    if (otp !== MOCK_OTP) {
        const error = new Error('Invalid OTP')
        error.status = 401
        throw error
    }
    const token = 'mock-token-' + Math.random().toString(36).slice(2)
    const user = { id: 'mock-user', name: 'Farmer', mobile, location: 'Unknown' }
    localStorage.setItem('tfip_token', token)
    localStorage.setItem('tfip_user', JSON.stringify(user))
    return { token, user }
}

async function mockRegister({ name, mobile, location, otp }) {
    await delay(600)
    if (otp !== MOCK_OTP) {
        const error = new Error('Invalid OTP')
        error.status = 401
        throw error
    }
    const token = 'mock-token-' + Math.random().toString(36).slice(2)
    const user = { id: 'mock-user', name, mobile, location }
    localStorage.setItem('tfip_token', token)
    localStorage.setItem('tfip_user', JSON.stringify(user))
    return { token, user }
}

export const authService = {
    async sendOtp(mobile) {
        if (env.USE_MOCK_API) return mockSendOtp(mobile)
        const { data } = await api.post('/api/auth/send-otp', { mobile })
        return data
    },

    async login({ mobile, otp }) {
        if (env.USE_MOCK_API) return mockVerifyAndLogin(mobile, otp)
        const { data } = await api.post('/api/auth/login', { mobile, otp })
        if (data?.token) localStorage.setItem('tfip_token', data.token)
        if (data?.user) localStorage.setItem('tfip_user', JSON.stringify(data.user))
        return data
    },

    async register({ name, mobile, location, otp }) {
        if (env.USE_MOCK_API) return mockRegister({ name, mobile, location, otp })
        const { data } = await api.post('/api/auth/register', { name, mobile, location, otp })
        if (data?.token) localStorage.setItem('tfip_token', data.token)
        if (data?.user) localStorage.setItem('tfip_user', JSON.stringify(data.user))
        return data
    },

    async me() {
        const cached = localStorage.getItem('tfip_user')
        if (cached) return JSON.parse(cached)
        if (env.USE_MOCK_API) return null
        const { data } = await api.get('/api/auth/me')
        return data
    },

    logout() {
        localStorage.removeItem('tfip_token')
        localStorage.removeItem('tfip_user')
    }
}
