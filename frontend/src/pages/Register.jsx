import { useState } from 'react'
import AuthLayout from '../components/auth/AuthLayout'
import FormField from '../components/common/FormField'
import Button from '../components/common/Button'
import Alert from '../components/common/Alert'
import Spinner from '../components/common/Spinner'
import { authService } from '../services/authService'
import { normalizeMobile, validateLocation, validateMobile, validateName, validateOtp } from '../utils/validators'
import { useAuth } from '../context/AuthContext'

export default function Register() {
    const { register } = useAuth()

    const [form, setForm] = useState({ name: '', mobile: '', location: '' })
    const [otp, setOtp] = useState('')
    const [otpSent, setOtpSent] = useState(false)
    const [errors, setErrors] = useState({})
    const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'creating'
    const [message, setMessage] = useState('')

    const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

    const onSendOtp = async (e) => {
        e.preventDefault()
        const nameErr = validateName(form.name)
        const mobileErr = validateMobile(form.mobile)
        const locationErr = validateLocation(form.location)
        const nextErrors = { name: nameErr, mobile: mobileErr, location: locationErr }
        setErrors(nextErrors)
        if (nameErr || mobileErr || locationErr) return
        try {
            setStatus('sending')
            setMessage('')
            await authService.sendOtp(normalizeMobile(form.mobile))
            setOtpSent(true)
            setMessage('OTP sent to your mobile number.')
        } catch (err) {
            setMessage(err?.message || 'Failed to send OTP')
        } finally {
            setStatus('idle')
        }
    }

    const onCreate = async (e) => {
        e.preventDefault()
        const nameErr = validateName(form.name)
        const mobileErr = validateMobile(form.mobile)
        const locationErr = validateLocation(form.location)
        const otpErr = validateOtp(otp)
        const nextErrors = { name: nameErr, mobile: mobileErr, location: locationErr, otp: otpErr }
        setErrors(nextErrors)
        if (nameErr || mobileErr || locationErr || otpErr) return
        try {
            setStatus('creating')
            setMessage('')
            await register({ ...form, mobile: normalizeMobile(form.mobile), otp })
            setMessage('Account created successfully.')
            // In a full app we'd redirect to dashboard here.
        } catch (err) {
            setMessage(err?.message || 'Registration failed')
        } finally {
            setStatus('idle')
        }
    }

    return (
        <AuthLayout title="Register" subtitle="Create your farmer account">
            {message && (
                <Alert id="register-alert" type={otpSent ? 'info' : 'danger'}>{message}</Alert>
            )}
            <form className="form" id="register-form" onSubmit={otpSent ? onCreate : onSendOtp}>
                <FormField label="Full Name" htmlFor="register-name" error={errors.name}>
                    <input
                        id="register-name"
                        name="name"
                        className="form-input"
                        placeholder="Your name"
                        value={form.name}
                        onChange={update('name')}
                        autoComplete="name"
                    />
                </FormField>

                <FormField label="Mobile Number" htmlFor="register-mobile" error={errors.mobile}>
                    <input
                        id="register-mobile"
                        name="mobile"
                        inputMode="tel"
                        autoComplete="tel"
                        className="form-input"
                        placeholder="Enter mobile number"
                        value={form.mobile}
                        onChange={update('mobile')}
                    />
                </FormField>

                <FormField label="Location" htmlFor="register-location" error={errors.location}>
                    <input
                        id="register-location"
                        name="location"
                        className="form-input"
                        placeholder="Village/Town or Farm Location"
                        value={form.location}
                        onChange={update('location')}
                        autoComplete="address-level2"
                    />
                </FormField>

                {otpSent && (
                    <FormField label="OTP" htmlFor="register-otp" error={errors.otp}>
                        <input
                            id="register-otp"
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
                        <Button id="register-send-otp" type="submit" variant="primary" disabled={status !== 'idle'}>
                            {status === 'sending' ? <Spinner /> : 'Send OTP'}
                        </Button>
                    ) : (
                        <Button id="register-create" type="submit" variant="primary" disabled={status !== 'idle'}>
                            {status === 'creating' ? <Spinner /> : 'Create Account'}
                        </Button>
                    )}
                </div>
            </form>
        </AuthLayout>
    )
}
