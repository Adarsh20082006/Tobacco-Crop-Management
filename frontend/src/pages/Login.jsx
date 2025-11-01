import { useState } from 'react'
import AuthLayout from '../components/auth/AuthLayout'
import FormField from '../components/common/FormField'
import Button from '../components/common/Button'
import Alert from '../components/common/Alert'
import Spinner from '../components/common/Spinner'
import { authService } from '../services/authService'
import { normalizeMobile, validateMobile, validateOtp } from '../utils/validators'
import { useAuth } from '../context/AuthContext'

export default function Login() {
    const { login } = useAuth()
    const [mobile, setMobile] = useState('')
    const [otp, setOtp] = useState('')
    const [otpSent, setOtpSent] = useState(false)
    const [errors, setErrors] = useState({})
    const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'verifying'
    const [message, setMessage] = useState('')

    const onSendOtp = async (e) => {
        e.preventDefault()
        const mobileErr = validateMobile(mobile)
        setErrors({ mobile: mobileErr })
        if (mobileErr) return
        try {
            setStatus('sending')
            setMessage('')
            await authService.sendOtp(normalizeMobile(mobile))
            setOtpSent(true)
            setMessage('OTP sent to your mobile number.')
        } catch (err) {
            setMessage(err?.message || 'Failed to send OTP')
        } finally {
            setStatus('idle')
        }
    }

    const onVerify = async (e) => {
        e.preventDefault()
        const mobileErr = validateMobile(mobile)
        const otpErr = validateOtp(otp)
        const nextErrors = { mobile: mobileErr, otp: otpErr }
        setErrors(nextErrors)
        if (mobileErr || otpErr) return
        try {
            setStatus('verifying')
            setMessage('')
            await login({ mobile: normalizeMobile(mobile), otp })
            setMessage('Logged in successfully.')
            // In a full app we'd redirect to dashboard here.
        } catch (err) {
            setMessage(err?.message || 'Login failed')
        } finally {
            setStatus('idle')
        }
    }

    return (
        <AuthLayout title="Login" subtitle="Login with your mobile number">
            {message && (
                <Alert id="login-alert" type={otpSent ? 'info' : 'danger'}>{message}</Alert>
            )}
            <form className="form" id="login-form" onSubmit={otpSent ? onVerify : onSendOtp}>
                <FormField label="Mobile Number" htmlFor="login-mobile" error={errors.mobile}>
                    <input
                        id="login-mobile"
                        name="mobile"
                        inputMode="tel"
                        autoComplete="tel"
                        className="form-input"
                        placeholder="Enter mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        aria-describedby={errors.mobile ? 'login-mobile-error' : 'login-mobile-helper'}
                    />
                </FormField>

                {otpSent && (
                    <FormField label="OTP" htmlFor="login-otp" error={errors.otp}>
                        <input
                            id="login-otp"
                            name="otp"
                            inputMode="numeric"
                            className="form-input"
                            placeholder="6-digit OTP"
                            maxLength={6}
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        />
                    </FormField>
                )}

                <div className="row">
                    {!otpSent ? (
                        <Button id="login-send-otp" type="submit" variant="primary" disabled={status !== 'idle'}>
                            {status === 'sending' ? <Spinner /> : 'Send OTP'}
                        </Button>
                    ) : (
                        <Button id="login-verify" type="submit" variant="primary" disabled={status !== 'idle'}>
                            {status === 'verifying' ? <Spinner /> : 'Verify & Login'}
                        </Button>
                    )}
                </div>
            </form>
        </AuthLayout>
    )
}
