import './styles.css'



export default function Footer() {
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">API Hub</div>
          <p>Conhecimento e organização para construir integrações melhores.</p>
        </div>
        <p>&copy; {anoAtual} API Hub. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}