import React, { useEffect, useMemo, useState } from 'react';
import { Copy, Download, Headphones, Instagram, MessageCircle, Send, ShieldCheck, Star, Users, Zap, Clock, Rocket, CheckCircle, LockKeyhole, RefreshCcw } from 'lucide-react';

const suporte = {
  instagram: '@ZION4K_P2P',
  whatsapp: '5515997433233',
};

const brandLogos = {
  'Android TV': 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Android_TV_logo.svg',
  TCL: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/TCL_Logo.svg',
  'Fire TV Stick': 'https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Fire_TV_logo.svg',
  'GHome TV': 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Google_Home_logo.svg',
  Philips: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Philips_logo_new.svg',
  Philco: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Philco_logo.svg',
  Samsung: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg',
  LG: 'https://upload.wikimedia.org/wikipedia/commons/2/20/LG_symbol.svg',
  PlayStore: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg',
  Roku: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Roku_logo.svg',
};

const apps = [
  {
    nome: 'ZION P2P',
    imagem: '/assets/zion-p2p.png',
    descricao: 'Aplicativo P2P estável e de alta performance para você curtir sem travamentos.',
    suportes: ['Android TV', 'TCL', 'Fire TV Stick', 'GHome TV', 'Philips', 'Philco', 'PlayStore'],
    codigo: '5982655',
    download: 'http://aftv.news/5982655',
    mensagem: 'Olá! Gostaria de fazer um Teste ZION P2P agora! 😊',
  },
  {
    nome: 'ZION IPTV',
    imagem: '/assets/zion-iptv.png',
    descricao: 'O melhor IPTV com canais ao vivo, filmes e séries em alta qualidade.',
    suportes: ['Android TV', 'TCL', 'Fire TV Stick', 'GHome TV', 'Philips', 'Philco', 'PlayStore'],
    codigo: '4807515',
    download: 'http://aftv.news/4807515',
    mensagem: 'Olá! Gostaria de fazer um Teste ZION IPTV agora! 😊',
  },
  {
    nome: 'VIZZION PLAY',
    imagem: '/assets/vizzion-play.png',
    descricao: 'Conteúdo completo com qualidade premium e a melhor experiência.',
    suportes: ['Samsung', 'LG', 'Roku', 'PlayStore'],
    codigo: '5338196',
    download: 'http://aftv.news/5338196',
    mensagem: 'Olá! Gostaria de fazer um Teste VIZZION PLAY agora! 😊',
  },
  {
    nome: 'FUN PLAY',
    imagem: '/assets/fun-play.png',
    descricao: 'Filmes, séries e desenhos para toda a família com muito entretenimento.',
    suportes: ['Samsung', 'LG', 'Roku', 'PlayStore'],
    codigo: '257286',
    download: 'http://aftv.news/257286',
    mensagem: 'Olá! Gostaria de fazer um Teste FUN PLAY agora! 😊',
  },
];

const atividades = [
  ['João de SP', 'acabou de solicitar teste do ZION IPTV', 'há 1 min'],
  ['Maria de RJ', 'acabou de solicitar teste do VIZZION PLAY', 'há 2 min'],
  ['Carlos de MG', 'acabou de solicitar teste do ZION P2P', 'há 3 min'],
  ['Ana de BA', 'acabou de solicitar teste do FUN PLAY', 'há 4 min'],
];

export default function App() {
  const [copiado, setCopiado] = useState('');
  const [online, setOnline] = useState(278);
  const [testes, setTestes] = useState(36);
  const [nome, setNome] = useState('');
  const [texto, setTexto] = useState('');
  const [estrelas, setEstrelas] = useState(5);
  const [comentarios, setComentarios] = useState([
    { nome: 'Carlos Silva', texto: 'Aplicativos top demais! Qualidade 4K mesmo, não trava nada.', estrelas: 5, tempo: 'há 5 minutos' },
    { nome: 'Juliana Santos', texto: 'Estou usando o Zion IPTV e estou amando, interface show!', estrelas: 5, tempo: 'há 18 minutos' },
    { nome: 'Rafael Mendes', texto: 'Suporte excelente, me ajudaram na instalação e ficou perfeito!', estrelas: 5, tempo: 'há 32 minutos' },
    { nome: 'Ana Paula', texto: 'Fun Play é ótimo para a família, muitos conteúdos!', estrelas: 5, tempo: 'há 45 minutos' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => setOnline((v) => v + Math.floor(Math.random() * 3) + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTestes((v) => v + Math.floor(Math.random() * 2) + 1), 6000);
    return () => clearInterval(interval);
  }, []);

  const whatsappBase = useMemo(() => `https://wa.me/${suporte.whatsapp}`, []);

  async function copiarCodigo(codigo) {
    await navigator.clipboard.writeText(codigo);
    setCopiado(codigo);
    setTimeout(() => setCopiado(''), 1800);
  }

  function enviarAvaliacao() {
    if (!nome.trim() || !texto.trim()) return;
    setComentarios([{ nome: nome.trim(), texto: texto.trim(), estrelas, tempo: 'agora' }, ...comentarios].slice(0, 6));
    setNome('');
    setTexto('');
    setEstrelas(5);
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="container nav">
          <img src="/assets/logo-zion-main.png" alt="ZION 4K" className="nav-logo" />
          <nav>
            <a href="#inicio">Início</a>
            <a href="#apps">Aplicativos</a>
            <a href="#avaliacoes">Depoimentos</a>
            <a href="#contato">Contato</a>
          </nav>
          <a className="support-btn" href={whatsappBase} target="_blank" rel="noreferrer"><Headphones size={18}/> Suporte</a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero container">
          <div className="hero-copy">
            <h1>A melhor experiência <span>em streaming</span></h1>
            <p>Aplicativos desenvolvidos para entregar a melhor qualidade, estabilidade e desempenho para você curtir o melhor do entretenimento.</p>
            <div className="features">
              <span><ShieldCheck/> Estável</span>
              <span><Star/> Qualidade 4K</span>
              <span><LockKeyhole/> Seguro</span>
              <span><RefreshCcw/> Atualizações</span>
            </div>
          </div>
          <img src="/assets/logo-zion-main.png" alt="ZION 4K" className="hero-logo" />
        </section>

        <section className="container stats-row">
          <div className="stat green"><Users/><strong>{online}</strong><span>Pessoas online agora</span><small>assistindo agora</small></div>
          <div className="stat purple"><Rocket/><strong>{testes}</strong><span>Testes liberados hoje</span><small>aproveite agora</small></div>
          <div className="stat blue"><ShieldCheck/><strong>24h</strong><span>Suporte disponível</span><small>todos os dias</small></div>
          <div className="stat gold"><Clock/><strong>Teste grátis</strong><span>Disponível por</span><small>tempo limitado!</small></div>
        </section>

        <div className="notice container">🎁 Teste grátis disponível <b>por tempo limitado!</b> Garanta já o seu.</div>

        <section id="apps" className="container apps-section">
          <h2>Nossos <span>Aplicativos</span></h2>
          <p className="section-subtitle">Escolha o aplicativo ideal e aproveite o melhor conteúdo.</p>
          <div className="apps-grid">
            {apps.map((app) => (
              <article className="app-card" key={app.codigo}>
                <div className="badge">Novo</div>
                <img className="app-img" src={app.imagem} alt={app.nome} />
                <h3>{app.nome}</h3>
                <p>{app.descricao}</p>
                <label>Código Downloader</label>
                <div className="code-box">{app.codigo}</div>
                <button className="copy-btn" onClick={() => copiarCodigo(app.codigo)}><Copy size={16}/>{copiado === app.codigo ? 'Código copiado!' : 'Copiar código'}</button>
                <a className="download-btn" href={app.download} target="_blank" rel="noreferrer"><Download size={16}/> Baixar aplicativo</a>
                <a className="test-btn" href={`${whatsappBase}?text=${encodeURIComponent(app.mensagem)}`} target="_blank" rel="noreferrer"><Rocket size={17}/> Teste grátis</a>
                <div className="available">Disponível para:</div>
                <div className="brand-grid">
                  {app.suportes.map((marca) => <img key={marca} src={brandLogos[marca]} alt={marca} title={marca} />)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container activity">
          <div className="activity-title">Atividades<br/>Recentes</div>
          {atividades.map(([pessoa, acao, tempo]) => <div className="activity-item" key={pessoa}><span></span><b>{pessoa}</b><p>{acao}</p><small>{tempo}</small></div>)}
        </section>

        <section id="avaliacoes" className="container reviews-area">
          <div className="review-form">
            <h2>Avalie nossos aplicativos</h2>
            <p>Sua opinião é muito importante para nós!</p>
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" />
            <div className="stars" aria-label="Avaliação">
              {[1,2,3,4,5].map((n) => <button key={n} onClick={() => setEstrelas(n)}>{n <= estrelas ? '★' : '☆'}</button>)}
            </div>
            <textarea value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Seu comentário" />
            <button className="send-review" onClick={enviarAvaliacao}><Send size={18}/> Enviar avaliação</button>
          </div>
          <div className="comments">
            <h2>Últimos comentários</h2>
            {comentarios.map((c, i) => <div className="comment" key={`${c.nome}-${i}`}><img src={`https://i.pravatar.cc/80?img=${10+i}`} alt="cliente"/><div><b>{c.nome}</b><span>{'★'.repeat(c.estrelas)}</span><p>{c.texto}</p></div><small>{c.tempo}</small></div>)}
          </div>
        </section>
      </main>

      <footer id="contato" className="container footer">
        <div><img src="/assets/logo-zion-main.png" alt="ZION 4K"/><p>Os melhores aplicativos para você curtir o melhor do entretenimento com qualidade e segurança.</p></div>
        <div><h4>Links rápidos</h4><a href="#inicio">Início</a><a href="#apps">Aplicativos</a><a href="#avaliacoes">Depoimentos</a></div>
        <div><h4>Fale conosco</h4><a href={whatsappBase}>📱 15 99743-3233</a><a href={`https://instagram.com/${suporte.instagram.replace('@','')}`}>📸 {suporte.instagram}</a></div>
        <div><h4>Formas de pagamento</h4><p>PIX • Visa • Mastercard</p><small>Pagamento 100% seguro</small></div>
      </footer>

      <a className="whatsapp-float" href={whatsappBase} target="_blank" rel="noreferrer"><MessageCircle size={30}/></a>
    </div>
  );
}
