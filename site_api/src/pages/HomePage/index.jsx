import './styles.css'
export default function Cadastro(){
    const [nome, setNome] = useState('')
    const [sobre, setSobre] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [error, setError] = useState('')
}

async function cadastroApi(event) {
    event.preventDefault()
    setMensagem('')
    setError('')

    try{
        await api.post('/usuarios', {nome, sobre})
        setNome('')
        setSobre('')
        setMensagem('Api cadastrado com sucesso!')
    } catch (error){
        console.log('Erro ao cadastrar o api!', error)
        setError('Não foi possível cadastrar no momento.')
    }
}

return(
    <div>
        <h1>Cadastrar Apis</h1>
        <p>Preencha os campos abaixo</p>
        <form onSubmit={cadastrarApi}>
            <label htmlFor="nome">Nome do Api</label>
            <input type="text"
            id="nome" 
            onChange={event => setNome(event.target.value)}
            placeholder='Ex.: SOAP'
            required
            value={nome}/>
        </form>
    </div>
)
