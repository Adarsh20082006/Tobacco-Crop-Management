import { Link, NavLink } from 'react-router-dom'
import AppRoutes from './routes'

export default function App() {
    return (
        <div className="app" id="app-root">
            <header className="app-header" id="app-header">
                <div className="container header-inner">
                    <Link to="/" className="brand" id="brand">
                        Tobacco Farming Intelligence
                    </Link>
                    <nav className="nav" aria-label="Main navigation">
                        <NavLink className="nav-link" to="/login" id="nav-login">Login</NavLink>
                        <NavLink className="nav-link" to="/register" id="nav-register">Register</NavLink>
                    </nav>
                </div>
            </header>
            <main className="app-main" id="app-main" role="main">
                <div className="container">
                    <AppRoutes />
                </div>
            </main>
            <footer className="app-footer" id="app-footer">
                <div className="container">
                    <small>© {new Date().getFullYear()} Tobacco Farming Intelligence Platform</small>
                </div>
            </footer>
        </div>
    )
}
