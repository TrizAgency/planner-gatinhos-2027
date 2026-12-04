import content from './content.json';
import sizes from './image-sizes.json';

const checkout = 'https://pay.kiwify.com.br/xSRJGNB';
const instagram = 'https://www.instagram.com/vickgrossi/';
const email = 'contatoplannergatinhos@gmail.com';
const icons = ['saude', 'alimentacao', 'rotina', 'gastos', 'viagem', 'memorias'];
const formats = ['imprimir', 'economica', 'digital'];
const samples = [
  ['ficha', 'Ficha do gato'], ['calendario', 'Calendário 2027'],
  ['vacinas', 'Vacinas'], ['checklist', 'Checklist de viagem'],
  ['reserva', 'Reserva para emergências'], ['conquistas', 'Conquistas'],
];

function Art({ name, alt = '', className = '', priority = false }) {
  const [width, height] = sizes[name];
  const mobile = sizes[name + '-mobile'];
  return (
    <picture className={className}>
      {mobile && <source media="(max-width: 700px)" srcSet={'/arte/' + name + '-mobile.webp'} width={mobile[0]} height={mobile[1]} />}
      <img src={'/arte/' + name + '.webp'} alt={alt} width={width} height={height}
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
    </picture>
  );
}

function Buy({ className = '', children = 'Quero o meu planner' }) {
  return <a className={'button ' + className} href={checkout}>{children}</a>;
}

function Heading({ label, title, children }) {
  return (
    <header className="section-heading">
      <p className="label">{label}</p><h2>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

function Checklist({ items }) {
  return <ul className="checklist">{items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>;
}

function Top() {
  const { hero } = content;
  return <>
    <div className="stripe" />
    <header className="wrap top">
      <a className="brand" href="#inicio">Planner Gatinhos 2027</a>
      <nav aria-label="Navegação principal">
        <a href="#paginas">O que tem dentro</a><a href="#formatos">Formatos</a>
        <a href="#quem-sou-eu">Quem sou eu</a><a href="#duvidas">Dúvidas</a>
        <Buy className="small"><span className="wide">Quero o meu</span><span className="narrow">Comprar</span></Buy>
      </nav>
    </header>
    <section className="wrap hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="label">{hero.label}</p><h1 id="hero-title">{hero.title}</h1>
        <p className="lead">{hero.intro}</p>
        <div className="actions"><Buy /><a className="button outline secondary" href="#paginas">Ver as páginas</a></div>
        <ul className="assurances">{hero.checks.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <Art name="hero" className="hero-art" alt="Capa do Planner Gatinhos 2027 e calendário de janeiro" priority />
    </section>
    <div className="highlights"><ul className="wrap">
      <li>146 páginas</li><li><span className="wide">Impresso A4 e A5</span><span className="narrow">A4 e A5</span></li>
      <li>Versão econômica</li><li>Digital para Goodnotes</li><li>Páginas por gato</li>
    </ul></div>
  </>;
}

function Benefits() {
  return <section className="section"><div className="wrap flow">
    <Heading label="Por que um planner só para eles" title="Carteirinha de vacina na gaveta, peso no bloco de notas, gasto com ração na cabeça?">
      A rotina de cuidado com gato é cheia de detalhes. O planner junta tudo num lugar só, para você lembrar do que importa e chegar na consulta com as informações na mão.
    </Heading>
    <div className="three benefits">{content.benefits.map(({ title, text }, i) =>
      <article key={title}><Art name={icons[i]} /><div><h3>{title}</h3><p>{text}</p></div></article>
    )}</div>
  </div></section>;
}

function Inside() {
  return <section id="paginas" className="section white"><div className="wrap flow inside">
    <Heading label="O que tem dentro" title="146 páginas pensadas para a vida com gatos">
      Do calendário do ano às conquistas de dezembro, com páginas para cada gato da casa.
    </Heading>
    <div className="gallery">{samples.map(([name, title]) => <Art key={name} name={name} alt={'Prévia da página ' + title} />)}</div>
    <div className="parts">{content.parts.map(({ number, title, count, text }) =>
      <article className="part" key={number}><span className="number">{number}</span><div>
        <header><h3>{title}</h3><span className="label">{count}</span></header><p>{text}</p>
      </div></article>
    )}</div>
    <p className="note">Mais 5 páginas de introdução: capa, boas-vindas, como usar, índice e legenda de ícones.</p>
  </div></section>;
}

function Month() {
  return <section className="section"><div className="wrap month">
    <div className="month-intro"><p className="label">Mês a mês</p><h2>Cada mês tem 9 páginas</h2>
      <p className="lead">As semanas não têm data: você usa no seu ritmo, sem desperdiçar página.</p></div>
    <Art name="mes" alt="Cinco modelos de página de janeiro, do calendário à foto do mês" />
    <Checklist items={content.monthly} />
  </div></section>;
}

function Formats() {
  return <section className="section pink" id="formatos"><div className="wrap flow">
    <Heading label="Formatos" title="Imprima ou use no tablet: você recebe todos os formatos" />
    <div className="three formats">{content.formats.map(({ label, title, text }, i) =>
      <article key={title}><Art name={formats[i]} alt={'Prévia do planner na versão ' + title.toLowerCase()} />
        <div><p className="label">{label}</p><h3>{title}</h3><p>{text}</p></div>
      </article>
    )}</div>
  </div></section>;
}

function Offer() {
  return <section className="section" id="oferta"><div className="wrap flow offer">
    <Heading label="Seu planner" title="Tudo para o 2027 dos seus gatos, em um só lugar" />
    <div className="bonuses">{content.bonuses.map(({ label, title, text }, i) =>
      <article key={title}><Art name={i === 0 ? 'adesivos' : 'guia'} /><div><p className="label">{label}</p><h3>{title}</h3><p>{text}</p></div></article>
    )}</div>
    <div className="offer-card">
      <div className="included"><p className="label">O que você recebe</p><h3>Planner Gatinhos 2027</h3><Checklist items={content.includes} /></div>
      <div className="price"><p className="label">Pagamento único</p><p className="amount">R$ 29,90</p>
        <p>à vista no Pix ou no cartão</p><Buy className="light" />
        <p className="terms"><span>Acesso imediato por e-mail</span><span>Compra segura pela Kiwify</span><span>7 dias de garantia</span></p>
      </div>
    </div>
  </div></section>;
}

function FAQ() {
  return <section id="duvidas" className="section white"><div className="wrap flow faq">
    <Heading label="Dúvidas" title="Perguntas frequentes" />
    <dl>{content.faq.map(({ question, answer }) => <div key={question}><dt>{question}</dt>
      <dd>{answer.includes(email) ? <>É só escrever para <a href={'mailto:' + email}>{email}</a>.</> : answer}</dd></div>)}</dl>
  </div></section>;
}

function About() {
  return <section id="quem-sou-eu" className="section"><div className="wrap flow about">
    <div className="profile"><Art name="vic" alt="Vic com os gatos Aurora e Darwin" />
      <div className="bio"><p className="label">Quem sou eu</p><h2>Oi, eu sou a Vic</h2>
        {content.bio.map((p, i) => <p key={p} className={i === 0 ? 'lead' : undefined}>{p}</p>)}
        <div className="social"><a className="button outline small" href={instagram}>Seguir @vickgrossi</a><em>a rotina deles está no Instagram</em></div>
      </div>
    </div>
    <div className="cats">{content.cats.map(({ label, title, text }) => <article key={title}>
      <p className="label">{label}</p><h3>{title}</h3><p>{text}</p>
    </article>)}</div>
  </div></section>;
}

function Footer() {
  return <>
    <section className="closing"><div className="wrap"><h2>Comece 2027 com tudo dos seus gatos no lugar</h2>
      <p className="lead">Saúde, rotina, gastos e memórias, mês a mês. <br /> Para imprimir ou usar no tablet.</p>
      <Buy className="light" /></div></section>
    <div className="stripe" />
    <footer className="wrap footer"><a className="brand" href="#inicio">Planner Gatinhos 2027</a>
      <a className="instagram" href={instagram}>@vickgrossi</a><a className="email" href={'mailto:' + email}>{email}</a>
      <p>Este planner não substitui o acompanhamento veterinário.</p><p className="copyright">© 2026 · Todos os direitos reservados</p>
    </footer>
  </>;
}

export default function Home() {
  return <div id="inicio"><a className="skip" href="#paginas">Ir para o conteúdo do planner</a>
    <main><Top /><Benefits /><Inside /><Month /><Formats /><Offer /><FAQ /><About /></main><Footer />
  </div>;
}
