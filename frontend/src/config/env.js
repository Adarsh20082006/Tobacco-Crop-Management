export const env = {
    API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
    USE_MOCK_API: String(import.meta.env.VITE_USE_MOCK_API).toLowerCase() === 'true',
}
