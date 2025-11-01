import axios from 'axios'
import { env } from '../config/env'

const api = axios.create({
    baseURL: env.API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Attach token if present
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('tfip_token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export default api
