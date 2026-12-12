import './styles.css'
import { Link } from 'react-router-dom'

export default function HomePage() {
    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-glow hero-glow-one" />
                <div className="hero-glow hero-glow-two" />
                <div className="hero-inner">
                    <div className="hero-copy">
                        <span className="eyebrow"><span /> Plataforma de APIs</span>
                        <h1>Conecte sistemas.<br /><em>Desenvolva o futuro.</em></h1>
                        <p>
                            Explore conceitos, conheça APIs úteis e mantenha uma biblioteca
                            organizada para acelerar seus projetos.
                        </p>
                        <div className="hero-actions">
                            <Link className="button-primary" to="/cadastrar">
                                Cadastrar uma API
                                <span aria-hidden="true">→</span>
                            </Link>
                            <Link className="button-secondary" to="/sobre">Como funciona</Link>
                        </div>
                    </div>

                    <div className="hero-visual" aria-label="Ilustração de arquitetura de API">
                        <div className="orbit orbit-one" />
                        <div className="orbit orbit-two" />
                        <div className="api-card api-card-left">
                            <span className="card-dot dot-green" />
                            <div>
                                <small>REQUEST</small>
                                <strong>GET /usuarios</strong>
                            </div>
                        </div>
                        <div className="server-stack">
                            <div className="server server-back"><span /><span /><span /></div>
                            <div className="server server-mid"><span /><span /><span /></div>
                            <div className="server server-front">
                                <div className="server-logo">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M8 12h8M12 8v8" />
                                        <circle cx="12" cy="12" r="8" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className="api-card api-card-right">
                            <span className="card-dot dot-blue" />
                            <div>
                                <small>RESPONSE</small>
                                <strong>200 OK</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="feature-strip" aria-label="Recursos da plataforma">
                <div className="feature-item">
                    <span className="feature-icon">01</span>
                    <div><strong>Aprenda</strong><p>Entenda o fluxo das APIs</p></div>
                </div>
                <div className="feature-item">
                    <span className="feature-icon">02</span>
                    <div><strong>Organize</strong><p>Cadastre suas integrações</p></div>
                </div>
                <div className="feature-item">
                    <span className="feature-icon">03</span>
                    <div><strong>Consulte</strong><p>Acesse tudo em um só lugar</p></div>
                </div>
            </section>
        </div>
    )
}