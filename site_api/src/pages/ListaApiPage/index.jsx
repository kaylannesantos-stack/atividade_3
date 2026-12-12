import './styles.css'
import api from '../../services/api'
import { useEffect, useState } from 'react'


export default function ListaApiPage() {
  const [apis, setApis] = useState([])
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/apis')
        setApis(response.data)
      } catch (error) {
        console.error('Erro ao buscar dados das apis:', error)
        setErro('Não foi possível carregar a biblioteca agora.')
      } finally {
        setCarregando(false)
      }
    }

    carregarDados()
  }, [])

  const filtradas = apis.filter((item) =>
    `${item.nome} ${item.sobre}`.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <section className="library-page">
      <div className="library-heading">
        <div>
          <span>Biblioteca</span>
          <h1>APIs cadastradas</h1>
          <p>Consulte e encontre rapidamente uma integração disponível.</p>
        </div>
        <div className="library-count">
          <strong>{String(apis.length).padStart(2, '0')}</strong>
          <span>APIs registradas</span>
        </div>
      </div>

      <div className="library-toolbar">
        <label className="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            type="search"
            value={busca}
            onChange={(event) => setBusca(event.target.value)}
            placeholder="Buscar por nome ou descrição"
          />
        </label>
      </div>

      {carregando && <div className="library-state">Carregando biblioteca...</div>}
      {erro && <div className="library-state error-state" role="alert">{erro}</div>}

      {!carregando && !erro && (
        <div className="api-grid">
          {filtradas.map((item, index) => (
            <article className="api-list-card" key={item.id ?? `${item.nome}-${index}`}>
              <div className="api-card-top">
                <div className="api-symbol">{item.nome?.charAt(0).toUpperCase() || 'A'}</div>
                <span className="api-status"><i /> Disponível</span>
              </div>
              <h2>{item.nome}</h2>
              <p>{item.sobre}</p>
              <div className="api-card-footer">
                <span>REST API</span>
                <button type="button" aria-label={`Ver detalhes de ${item.nome}`}>Ver detalhes <b>→</b></button>
              </div>
            </article>
          ))}
        </div>
      )}

      {!carregando && !erro && filtradas.length === 0 && (
        <div className="library-state">
          Nenhuma API encontrada para "{busca}".
        </div>
      )}
    </section>
  )
}

