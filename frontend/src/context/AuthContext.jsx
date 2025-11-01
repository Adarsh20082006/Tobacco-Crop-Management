import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let mounted = true
            ; (async () => {
                try {
                    const me = await authService.me()
                    if (mounted) setUser(me)
                } finally {
                    if (mounted) setLoading(false)
                }
            })()
        return () => { mounted = false }
    }, [])

    const value = useMemo(() => ({
        user,
        loading,
        async login({ mobile, otp }) {
            const data = await authService.login({ mobile, otp })
            setUser(data.user)
            return data
        },
        async register({ name, mobile, location, otp }) {
            const data = await authService.register({ name, mobile, location, otp })
            setUser(data.user)
            return data
        },
        logout() {
            authService.logout()
            setUser(null)
        }
    }), [user, loading])

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
