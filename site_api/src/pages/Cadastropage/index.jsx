import { useState } from 'react'
import api from '../../services/api'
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
            await api.post('/apis', { nome, sobre })
            setNome('')
            setSobre('')
            setMensagem('Api cadastrado com sucesso!')
        } catch (error) {
            console.log('Erro ao cadastrar o api!', error)
            setError('Não foi possível cadastrar no momento.')
        }
    }

    return (
        <section className="form-page">
            <div className="page-heading">
                <span>Nova integração</span>
                <h1>Cadastrar API</h1>
                <p>Adicione uma API à biblioteca para encontrá-la rapidamente.</p>
            </div>
            <div className="form-layout">
                <aside className="form-aside">
                    <span className="aside-number">01</span>
                    <h2>Registre os dados essenciais</h2>
                    <p>Informe um nome claro e descreva o principal recurso oferecido pela API.</p>
                    <div className="aside-tip">
                        <span>i</span>
                        <p>O cadastro fica disponível imediatamente na biblioteca.</p>
                    </div>
                </aside>
                <form className="api-form" onSubmit={cadastroApi}>
                    <div className="field-group">
                        <label htmlFor="nome">Nome da API</label>
                        <input
                            type="text"
                            id="nome"
                            onChange={event => setNome(event.target.value)}
                            placeholder="Ex.: ViaCEP"
                            required
                            value={nome}
                        />
                    </div>
                    <div className="field-group">
                        <label htmlFor="sobre">Descrição</label>
                        <textarea
                            id="sobre"
                            onChange={event => setSobre(event.target.value)}
                            placeholder="Descreva o que esta API oferece"
                            required
                            value={sobre}
                            rows="5"
                        />
                    </div>
                    <button className="submit-button" type="submit">Cadastrar API <span>→</span></button>
                    {mensagem && <div className="form-alert success" role="status">{mensagem}</div>}
                    {error && <div className="form-alert error" role="alert">{error}</div>}
                </form>
            </div>
        </section>
    )
}