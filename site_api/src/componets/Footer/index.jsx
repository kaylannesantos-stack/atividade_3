import './styles.css'



export default function Footer() {
  const anoAtual = new Date().getFullYear()

  return (
    <footer>
      <p>&copy; { anoAtual } Todos os direitos reservados.</p>
      <p>Curiosidades - Bahia</p>
    </footer>
  )
}