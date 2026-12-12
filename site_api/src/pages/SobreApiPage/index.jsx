import './styles.css'


export default function SobreApiPage(){
    return (
        <section className="about-page">
            <header className="about-hero">
                <span>Guia essencial</span>
                <h1>Entenda como as APIs funcionam</h1>
                <p>Conheça o fluxo de comunicação que conecta aplicativos, serviços e dados.</p>
            </header>

            <div className="about-layout">
                <nav className="about-nav" aria-label="Seções sobre APIs">
                    <a href="#como"><span>01</span> Como funciona</a>
                    <a href="#verbos"><span>02</span> Métodos HTTP</a>
                    <a href="#status"><span>03</span> Status de resposta</a>
                    <a href="#exemplos"><span>04</span> Exemplos reais</a>
                </nav>

                <div className="about-content">
                    <article id="como">
                        <span className="section-number">01</span>
                        <h2>Como funciona</h2>
                        <p>Uma API é uma ponte que permite que sistemas diferentes troquem informações de forma padronizada.</p>
                        <div className="flow-box">
                            <div><small>REQUISIÇÃO</small><strong>Cliente → API</strong></div>
                            <span>→</span>
                            <div><small>RESPOSTA</small><strong>API → Cliente</strong></div>
                        </div>
                        <p>O cliente envia uma requisição HTTP a um endpoint. O servidor processa o pedido e devolve dados, normalmente em JSON, junto com um código de status.</p>
                    </article>

                    <article id="verbos">
                        <span className="section-number">02</span>
                        <h2>Métodos HTTP</h2>
                        <div className="method-grid">
                            <div><strong>GET</strong><p>Buscar ou ler dados</p></div>
                            <div><strong>POST</strong><p>Criar novos dados</p></div>
                            <div><strong>PUT</strong><p>Atualizar registros</p></div>
                            <div><strong>DELETE</strong><p>Remover registros</p></div>
                        </div>
                    </article>

                    <article id="status">
                        <span className="section-number">03</span>
                        <h2>Códigos de status</h2>
                        <div className="status-list">
                            <div><strong className="status-ok">200</strong><p><b>OK</b> — a requisição foi concluída.</p></div>
                            <div><strong className="status-created">201</strong><p><b>Created</b> — um novo recurso foi criado.</p></div>
                            <div><strong className="status-warning">400</strong><p><b>Bad Request</b> — dados enviados são inválidos.</p></div>
                            <div><strong className="status-warning">404</strong><p><b>Not Found</b> — o recurso não existe.</p></div>
                            <div><strong className="status-error">500</strong><p><b>Server Error</b> — houve uma falha no servidor.</p></div>
                        </div>
                    </article>

                    <article id="exemplos">
                        <span className="section-number">04</span>
                        <h2>Exemplos reais</h2>
                        <div className="example-grid">
                            <div><b>Social</b><p>Login com Google ou GitHub.</p></div>
                            <div><b>Pagamentos</b><p>PIX e cartão em lojas online.</p></div>
                            <div><b>Mapas</b><p>Localização e previsão do tempo.</p></div>
                            <div><b>CEP</b><p>Preenchimento automático de endereço.</p></div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}