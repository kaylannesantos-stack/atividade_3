import './styles.css'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className="site-header">
            <div className="header-inner">
                <Link className="brand" to="/" onClick={closeMenu} aria-label="Ir para o início">
                    <span className="brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                            <path d="M7 7.5h10M7 12h10M7 16.5h6" />
                            <path d="M5 3.5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" />
                        </svg>
                    </span>
                    <span>
                        <strong>API</strong> Hub
                    </span>
                </Link>

                <button
                    className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
                    type="button"
                    aria-label="Abrir menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
                    <NavLink to="/" end onClick={closeMenu}>Início</NavLink>
                    <NavLink to="/sobre" onClick={closeMenu}>Sobre APIs</NavLink>
                    <NavLink to="/clientes" onClick={closeMenu}>Biblioteca</NavLink>
                    <Link className="nav-cta" to="/cadastrar" onClick={closeMenu}>Cadastrar API</Link>
                </nav>
            </div>
        </header>
    )
}