import './styles.css'
import api from '../../services/api'
import { useEffect, useState } from 'react'


export default function ListaApiPage() {
  const [apis, setApis] = useState([])

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/apis')
        setApis(response.data)
      } catch (error) {
        console.error('Erro ao buscar dados das apis:', error)
      }
    }

    carregarDados()
  }, [])

return(
    <div>
        <h1>Apis cadastradas</h1>
        <p>consulte as apis cadastradas no sitema.</p>
        <ul>
            {apis.map(api1 =>(
                <li key={apis.email}>
                    <div>
                    {api1.nome}
                    {api1.sobre}
                    </div>
                </li>
            ))}
        </ul>
    </div>

  )

}

