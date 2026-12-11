import './styles.css'


export default function SobreApiPage(){
    <div>
        <h1>Sobre APIs</h1>
        <nav>
            <ul>
                <li><a href="#como">Como funciona</a></li>
                <li><a href="#verbos">Os 4 verbos</a></li>
                <li><a href="#status">Códigos de Status</a></li>
                <li><a href="#exemplos">Exemplos reais</a></li>
            </ul>
        </nav>

        <h2 id="como">Como funciona</h2>
        <p>Como funciona na prática (Ciclo Request / Response) Quase toda comunicação na web acontece através do protocolo HTTP/HTTPS em dois passos:
        </p>
        <p> 1 - Requisição (Request): O seu site envia um pedido para um endereço específico (chamado de Endpoint, que parece uma URL comum, ex: https://api.exemplo.com/usuarios).</p>
        <p>2 - Resposta (Response): O servidor processa o pedido e devolve os dados (geralmente em formato JSON, que é leve e fácil de ler tanto por humanos quanto por máquinas) junto com um código de status.</p>

        <h2 id="verbos">Os 4 verbos</h2>
        <p>Os 4 verbos principais (Métodos HTTP) Se você for criar uma seção sobre "Como interagimos com uma API", vale destacar os métodos mais comuns:
        </p>
        <p>- GET: Buscar ou ler dados (ex: carregar a lista de produtos de uma loja).</p>
        <p>  - POST: Criar ou enviar novos dados (ex: cadastrar um novo usuário em um formulário).</p>
        <p>- PUT / PATCH: Atualizar dados existentes (ex: editar a foto de perfil).</p>
        <p>- DELETE: Apagar dados (ex: remover um item do carrinho).</p>

        <h2 id="status">Códigos de Status</h2>
        <p>Códigos de Status mais comuns. Toda resposta vem acompanhada de um número de 3 dígitos que diz se deu tudo certo ou o que falhou:</p>
        <p>200 (OK): Tudo certo, aqui estão os dados.</p>
        <p>201 (Created): Novo recurso criado com sucesso (comum após um POST).</p>
        <p>400 (Bad Request): Você enviou algo errado na requisição.</p>
        <p>401 / 403 (Unauthorized / Forbidden): Falta permissão ou chave de acesso (API Key).</p>
        <p>404 (Not Found): O endereço ou dado pedido não existe.</p>
        <p>500 (Internal Server Error): O problema é no servidor, não no seu pedido.</p>

        <h2 id="exemplos">Exemplos reais</h2>
        <p>Exemplos reais para colocar no seu site. Mostrar onde as APIs estão no dia a dia ajuda qualquer visitante a entender o conceito na hora:</p>
        <p>Login social: Entrar em um site usando "Continuar com o Google" ou "GitHub".</p>
        <p>Pagamentos: Pagar com PIX ou cartão no checkout de uma loja (o site usa a API do Mercado Pago, Stripe, etc.).</p>
        <p>Mapas e Clima: Um app de delivery mostrando o motoboy no mapa (API do Google Maps) ou a previsão do tempo na tela inicial.</p>
        <p>CEP: Digitar o CEP em um cadastro e o endereço preencher sozinho (como a API gratuita ViaCEP).</p>



    </div>
}