export function validateName(name) {
    if (!name || name.trim().length < 2) return 'Please enter your full name.'
    return ''
}

export function normalizeMobile(mobile) {
    return String(mobile || '').replace(/\D/g, '')
}

export function validateMobile(mobile) {
    const digits = normalizeMobile(mobile)
    if (digits.length < 8 || digits.length > 15) return 'Enter a valid mobile number.'
    return ''
}

export function validateLocation(loc) {
    if (!loc || loc.trim().length < 2) return 'Enter your village/town or farm location.'
    return ''
}

export function validateOtp(otp) {
    const digits = String(otp || '').replace(/\D/g, '')
    if (digits.length !== 6) return 'Enter the 6-digit OTP.'
    return ''
}
