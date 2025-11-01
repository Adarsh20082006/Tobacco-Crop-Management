export default function Spinner({ size = 16 }) {
    const style = { width: size, height: size, borderWidth: size / 8 }
    return (
        <span
            className="spinner"
            style={{
                display: 'inline-block',
                border: `${style.borderWidth}px solid #e5e7eb`,
                borderTopColor: 'var(--brand)',
                borderRadius: '50%',
                width: style.width,
                height: style.height,
                animation: 'spin 1s linear infinite'
            }}
            aria-label="Loading"
        />
    )
}

/* Add keyframes via CSS-in-JS injection for portability */
const styleEl = document.createElement('style')
styleEl.innerHTML = `@keyframes spin { to { transform: rotate(360deg) } }`
document.head.appendChild(styleEl)
