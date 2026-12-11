import { useState } from 'react'
import api from './services/api' // ajuste o caminho se o seu arquivo api estiver em outra pasta
import './styles.css'

export default function Cadastro() {
    const [nome, setNome] = useState('')
    const [sobre, setSobre] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [error, setError] = useState('')

    async function cadastroApi(event) {
        event.preventDefault()
        setMensagem('')
        setError('')

        try {
            await api.post('/usuarios', { nome, sobre })
            setNome('')
            setSobre('')
            setMensagem('Api cadastrado com sucesso!')
        } catch (error) {
            console.log('Erro ao cadastrar o api!', error)
            setError('Não foi possível cadastrar no momento.')
        }
    }

    return (
        <div>
            <h1>Cadastrar Apis</h1>
            <p>Preencha os campos abaixo</p>
            <form onSubmit={cadastroApi}>
                <label htmlFor="nome">Nome do Api</label>
                <input
                    type="text"
                    id="nome"
                    onChange={event => setNome(event.target.value)}
                    placeholder='Ex.: SOAP'
                    required
                    value={nome}
                />

                <label htmlFor="sobre">Sobre</label>
                <input
                    type="text"
                    id='sobre'
                    onChange={event => setSobre(event.target.value)}
                    placeholder='O api é sobre'
                    required
                    value={sobre}
                />

                <button type='submit'>Cadastrar</button>

                {mensagem && <p>{mensagem}</p>}
                {error && <p>{error}</p>}
            </form>
        </div>
    )
}