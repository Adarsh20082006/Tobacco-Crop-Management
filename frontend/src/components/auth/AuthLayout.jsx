export default function AuthLayout({ title, subtitle, children }) {
    return (
        <section className="auth-layout" id="auth-layout">
            <div className="card auth-card" id="auth-card">
                {title && (
                    <h1 className="card-title" id="auth-title">{title}</h1>
                )}
                {subtitle && (
                    <p className="card-subtitle" id="auth-subtitle">{subtitle}</p>
                )}
                <div>{children}</div>
            </div>
        </section>
    )
}
