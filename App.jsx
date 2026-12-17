import { useEffect, useState } from 'react';
import { WHATSAPP_NUMBER } from './config';

const STORAGE_KEY = 'estuda-em-dia-demo-v1';

const demoData = {
  leads: [
    { id: 101, name: 'Ana Costa', phone: '(42) 99999-0001', goal: 'Organizar a rotina da faculdade', course: 'Administração', hours: '6 a 8 horas', format: 'Plano semanal', status: 'Novo', createdAt: '17/12/2026', sample: true },
    { id: 102, name: 'Lucas Martins', phone: '(42) 99999-0002', goal: 'Estudar para concurso', course: 'Concurso público', hours: '3 a 5 horas', format: 'Plano semanal', status: 'Em contato', createdAt: '16/12/2026', sample: true },
  ],
  students: [
    { id: 201, name: 'Mariana Souza', phone: '(42) 99999-0003', goal: 'Manter constância nos estudos', course: 'Análise e Desenvolvimento de Sistemas', plan: 'Essencial', status: 'Ativo', sample: true },
  ],
  deliveries: [
    { id: 301, student: 'Mariana Souza', title: 'Plano de estudos — semana 1', due: '20/12/2026', status: 'Em preparação', sample: true },
  ],
  reminders: [
    { id: 401, title: 'Revisar plano de Mariana', date: '19/12/2026', done: false, sample: true },
    { id: 402, title: 'Retornar contato de Lucas', date: '18/12/2026', done: false, sample: true },
  ],
};

function readData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : demoData;
  } catch {
    return demoData;
  }
}

function makeWhatsAppLink(message) {
  const text = encodeURIComponent(message);
  const phone = WHATSAPP_NUMBER.replace(/\D/g, '');
  return phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
}

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-6"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    external: <><path d="M14 3h7v7M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></>,
    trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    reset: <><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/></>,
  };
  return <svg {...common}>{paths[name] || paths.spark}</svg>;
}

function Header({ view, setView }) {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" onClick={() => setView('home')} aria-label="Estuda em Dia — início">
        <span className="brand-mark"><Icon name="book" size={22} /></span>
        <span>estuda<span className="brand-light">em dia</span><small>PLANEJAMENTO QUE ACOLHE</small></span>
      </a>
      <nav className="main-nav" aria-label="Navegação principal">
        {view === 'home' ? <><a href="#como-funciona">Como funciona</a><a href="#beneficios">Benefícios</a><a href="#planos">Planos</a></> : <button className="nav-link" onClick={() => setView('home')}>Voltar ao site</button>}
      </nav>
      <button className="header-cta" onClick={() => setView(view === 'admin' ? 'home' : 'admin')}>
        {view === 'admin' ? 'Ver página inicial' : 'Painel de gestão'} <Icon name="arrow" size={16} />
      </button>
    </header>
  );
}

function LandingPage({ onLeadCreated }) {
  const [form, setForm] = useState({ name: '', phone: '', course: '', goal: '', hours: '3 a 5 horas', format: 'Plano semanal' });
  const [notice, setNotice] = useState('');

  function update(field, value) { setForm((current) => ({ ...current, [field]: value })); }

  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.course.trim() || !form.goal.trim()) {
      setNotice('Preencha os campos obrigatórios para montar sua solicitação.');
      return;
    }
    const lead = { ...form, id: Date.now(), status: 'Novo', createdAt: new Date().toLocaleDateString('pt-BR'), sample: false };
    onLeadCreated(lead);
    const message = `Olá! Meu nome é ${form.name}. Quero conhecer o Estuda em Dia.\nMeu WhatsApp: ${form.phone}\nCurso/objetivo: ${form.course}\nMinha meta: ${form.goal}\nTempo disponível: ${form.hours} por semana\nFormato desejado: ${form.format}`;
    setNotice('Solicitação registrada neste navegador. Agora você pode continuar pelo WhatsApp.');
    window.open(makeWhatsAppLink(message), '_blank', 'noopener,noreferrer');
    setForm({ name: '', phone: '', course: '', goal: '', hours: '3 a 5 horas', format: 'Plano semanal' });
  }

  return (
    <>
      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> MENOS CORRERIA, MAIS CONSTÂNCIA</div>
            <h1>Seu estudo no seu ritmo. <em>Sem deixar a vida de lado.</em></h1>
            <p className="hero-text">Um plano de estudos pensado para a sua rotina real — com prioridades claras, metas possíveis e espaço para respirar.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#montar-plano">Quero organizar meus estudos <Icon name="arrow" size={18} /></a>
              <a className="text-link" href="#como-funciona">Conhecer a proposta <span>↓</span></a>
            </div>
            <div className="hero-proof"><div className="avatar-stack"><span>A</span><span>M</span><span>J</span></div><p><strong>Seu plano começa com você.</strong><br />Sem fórmulas prontas ou cobranças impossíveis.</p></div>
          </div>
          <div className="hero-visual" aria-label="Ilustração de um planejamento de estudos semanal">
            <div className="visual-glow" />
            <div className="study-card">
              <div className="study-card-top"><span className="mini-label">SUA SEMANA, COM INTENÇÃO</span><span className="live-dot" /></div>
              <div className="progress-heading"><div><small>Progresso semanal</small><strong>Você está no caminho!</strong></div><span className="progress-number">72%</span></div>
              <div className="progress-track"><span /></div>
              <div className="week-grid"><div className="week-day"><small>SEG</small><b>✓</b><span>Revisão</span></div><div className="week-day active"><small>TER</small><b>2h</b><span>Projeto</span></div><div className="week-day"><small>QUA</small><b>✓</b><span>Leitura</span></div><div className="week-day"><small>QUI</small><b>1h</b><span>Exercícios</span></div><div className="week-day"><small>SEX</small><b>♡</b><span>Leve</span></div></div>
              <div className="next-task"><span className="task-icon"><Icon name="spark" size={18} /></span><div><small>PRÓXIMO PASSO</small><strong>Revisar o conteúdo de hoje</strong></div><span className="task-time">25 min</span></div>
              <div className="sticky-note"><span>um passo de cada vez</span><b>✳</b></div>
            </div>
            <div className="float-pill pill-top"><Icon name="check" size={15} /> Metas possíveis</div>
            <div className="float-pill pill-bottom"><Icon name="clock" size={15} /> No seu tempo</div>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          </div>
        </section>

        <section className="ticker"><span>ORGANIZAÇÃO</span><b>✳</b><span>FOCO</span><b>✳</b><span>LEVEZA</span><b>✳</b><span>CONSTÂNCIA</span><b>✳</b><span>SEU TEMPO</span></section>

        <section className="section how-section" id="como-funciona">
          <div className="section-intro"><span className="eyebrow">UM COMEÇO MAIS SIMPLES</span><h2>Não é sobre estudar mais.<br /><em>É sobre estudar melhor.</em></h2><p>A gente transforma seus objetivos em uma rotina que faça sentido para a sua semana — inclusive nos dias mais cheios.</p></div>
          <div className="steps-grid">
            <article className="step-card"><span className="step-number">01</span><div className="step-icon"><Icon name="message" size={23} /></div><h3>Conte sua rotina</h3><p>Entendemos seu objetivo, seu tempo disponível e o que mais pesa hoje na sua organização.</p></article>
            <article className="step-card"><span className="step-number">02</span><div className="step-icon"><Icon name="calendar" size={23} /></div><h3>Receba um plano possível</h3><p>Organizamos prioridades e blocos de estudo em um plano prático, sem lotar todos os seus horários.</p></article>
            <article className="step-card"><span className="step-number">03</span><div className="step-icon"><Icon name="spark" size={23} /></div><h3>Ajuste e continue</h3><p>Você acompanha o que funcionou e pode ajustar o plano conforme a vida acontece.</p></article>
          </div>
        </section>

        <section className="benefits-section" id="beneficios">
          <div className="benefits-art"><div className="quote-card"><span className="quote-mark">“</span><p>Consistência não é fazer tudo. É conseguir voltar.</p><small>UM LEMBRETE DO ESTUDA EM DIA</small></div><div className="leaf-shape leaf-a"/><div className="leaf-shape leaf-b"/><div className="sun-shape" /></div>
          <div className="benefits-copy"><span className="eyebrow">PLANEJADO PARA A VIDA REAL</span><h2>Um plano que cabe na sua agenda — <em>e não o contrário.</em></h2><ul className="benefit-list"><li><span><Icon name="check" size={16} /></span><div><strong>Clareza para começar</strong><p>Saiba qual é o próximo passo, sem perder tempo decidindo por onde ir.</p></div></li><li><span><Icon name="check" size={16} /></span><div><strong>Metas que respeitam seu tempo</strong><p>O planejamento considera trabalho, faculdade, descanso e imprevistos.</p></div></li><li><span><Icon name="check" size={16} /></span><div><strong>Flexibilidade para recomeçar</strong><p>Seu plano pode mudar quando sua rotina mudar. Sem culpa.</p></div></li></ul></div>
        </section>

        <section className="plans-section" id="planos"><div className="section-intro centered"><span className="eyebrow">COMECE DO SEU JEITO</span><h2>Organização sem complicação.</h2><p>Valores iniciais sugeridos para validar a proposta. O atendimento e a contratação são feitos manualmente pelo WhatsApp nesta versão.</p></div><div className="plan-cards"><article className="plan-card"><span className="plan-tag">PARA COMEÇAR</span><h3>Essencial</h3><p>Um plano para tirar suas metas do papel e organizar a semana.</p><div className="price"><strong>R$ 19,90</strong><span>/ mês</span></div><ul><li>Diagnóstico inicial de rotina</li><li>Plano semanal personalizado</li><li>Uma revisão por mês</li></ul><a href="#montar-plano" className="button button-outline">Tenho interesse <Icon name="arrow" size={16} /></a></article><article className="plan-card featured"><span className="plan-tag">MAIS ACOMPANHAMENTO</span><h3>Em Movimento</h3><p>Para quem quer ajustar o percurso com mais frequência.</p><div className="price"><strong>R$ 39,90</strong><span>/ mês</span></div><ul><li>Tudo do plano Essencial</li><li>Revisão quinzenal do planejamento</li><li>Lembretes e acompanhamento</li></ul><a href="#montar-plano" className="button button-primary">Quero saber mais <Icon name="arrow" size={16} /></a></article></div><p className="pricing-note">* Preços hipotéticos de teste. Não há cobrança ou pagamento integrado nesta demonstração.</p></section>

        <section className="lead-section" id="montar-plano">
          <div className="lead-copy"><span className="eyebrow">SEU PRÓXIMO PASSO</span><h2>Vamos montar um plano que <em>funcione para você?</em></h2><p>Preencha o formulário. A sua solicitação ficará registrada nesta demonstração e uma mensagem será preparada para continuar a conversa pelo WhatsApp.</p><div className="lead-promise"><Icon name="lock" size={17} /><span>Use apenas dados fictícios nesta versão de demonstração.</span></div></div>
          <form className="lead-form" onSubmit={submit}>
            <div className="form-heading"><span>01 — CONTE UM POUCO SOBRE VOCÊ</span><strong>Vamos começar?</strong></div>
            <label>Seu nome *<input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Como podemos chamar você?" required /></label>
            <label>WhatsApp *<input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="(00) 00000-0000" required /></label>
            <label>O que você estuda ou quer alcançar? *<input value={form.course} onChange={(e) => update('course', e.target.value)} placeholder="Ex.: faculdade, concurso, certificação" required /></label>
            <label>Qual é seu principal objetivo? *<textarea value={form.goal} onChange={(e) => update('goal', e.target.value)} placeholder="Ex.: organizar as matérias e não deixar atividades acumularem" rows="3" required /></label>
            <div className="form-row"><label>Tempo disponível por semana<select value={form.hours} onChange={(e) => update('hours', e.target.value)}><option>Até 2 horas</option><option>3 a 5 horas</option><option>6 a 8 horas</option><option>Mais de 8 horas</option></select></label><label>Formato desejado<select value={form.format} onChange={(e) => update('format', e.target.value)}><option>Plano semanal</option><option>Acompanhamento quinzenal</option><option>Quero uma orientação</option></select></label></div>
            <button className="button button-primary form-submit" type="submit">Enviar e continuar no WhatsApp <Icon name="arrow" size={17} /></button>
            {notice && <p className="form-notice" role="status">{notice}</p>}
          </form>
        </section>
      </main>
      <footer className="site-footer"><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><Icon name="book" size={20} /></span><span>estuda<span className="brand-light">em dia</span><small>PLANEJAMENTO QUE ACOLHE</small></span></a><p>Um passo de cada vez. No seu ritmo.</p><span>© 2026 Estuda em Dia · Projeto MVP</span></footer>
    </>
  );
}

function StatusPill({ children }) {
  const styles = { 'Novo': 'status-new', 'Em contato': 'status-contact', 'Convertido': 'status-done', 'Ativo': 'status-done', 'Inativo': 'status-muted', 'Em preparação': 'status-contact', 'Entregue': 'status-done', 'Pendente': 'status-new' };
  return <span className={`status-pill ${styles[children] || 'status-muted'}`}>{children}</span>;
}

function AdminPanel({ data, setData, resetData }) {
  const [tab, setTab] = useState('Visão geral');
  const [showReminderForm, setShowReminderForm] = useState(false);
  const [showDeliveryForm, setShowDeliveryForm] = useState(false);
  const [reminder, setReminder] = useState({ title: '', date: '' });
  const [delivery, setDelivery] = useState({ student: data.students[0]?.name || '', title: '', due: '' });
  const [filter, setFilter] = useState('Todos');

  const tabs = ['Visão geral', 'Interessados', 'Estudantes', 'Entregas', 'Lembretes'];
  const newLeads = data.leads.filter((l) => l.status === 'Novo').length;
  const activeStudents = data.students.filter((s) => s.status === 'Ativo').length;
  const pendingDeliveries = data.deliveries.filter((d) => d.status !== 'Entregue').length;
  const pendingReminders = data.reminders.filter((r) => !r.done).length;

  function updateLeadStatus(id, status) {
    setData((d) => ({ ...d, leads: d.leads.map((l) => l.id === id ? { ...l, status } : l) }));
  }
  function convertLead(lead) {
    if (data.students.some((s) => s.phone === lead.phone)) return;
    const student = { id: Date.now(), name: lead.name, phone: lead.phone, goal: lead.goal, course: lead.course, plan: 'Essencial', status: 'Ativo', sample: false };
    setData((d) => ({ ...d, students: [...d.students, student], leads: d.leads.map((l) => l.id === lead.id ? { ...l, status: 'Convertido' } : l) }));
  }
  function updateDelivery(id, status) {
    setData((d) => ({ ...d, deliveries: d.deliveries.map((x) => x.id === id ? { ...x, status } : x) }));
  }
  function toggleReminder(id) {
    setData((d) => ({ ...d, reminders: d.reminders.map((r) => r.id === id ? { ...r, done: !r.done } : r) }));
  }
  function addReminder(event) {
    event.preventDefault();
    if (!reminder.title.trim() || !reminder.date) return;
    setData((d) => ({ ...d, reminders: [{ ...reminder, id: Date.now(), done: false, sample: false }, ...d.reminders] }));
    setReminder({ title: '', date: '' });
    setShowReminderForm(false);
  }
  function addDelivery(event) {
    event.preventDefault();
    if (!delivery.student || !delivery.title.trim() || !delivery.due) return;
    setData((d) => ({ ...d, deliveries: [{ ...delivery, id: Date.now(), status: 'Em preparação', sample: false }, ...d.deliveries] }));
    setDelivery({ student: data.students[0]?.name || '', title: '', due: '' });
    setShowDeliveryForm(false);
  }
  function exportData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'estuda-em-dia-dados-demo.json'; a.click(); URL.revokeObjectURL(url);
  }

  return (
    <main className="admin-wrap">
      <div className="admin-head"><div><span className="eyebrow">ÁREA DE GESTÃO</span><h1>Painel de <em>acompanhamento</em></h1><p>Organize contatos, estudantes, entregas e próximos passos.</p></div><div className="admin-actions"><button className="button button-outline small-button" onClick={exportData}>Exportar dados</button><button className="icon-button" title="Restaurar dados de demonstração" onClick={resetData}><Icon name="reset" size={17} /></button></div></div>
      <div className="demo-alert"><span className="demo-alert-icon">i</span><p><strong>Modo demonstração:</strong> os dados ficam salvos apenas neste navegador. Os registros de exemplo estão identificados como demonstração. Não use informações reais de clientes.</p></div>
      <nav className="admin-tabs" aria-label="Seções do painel">{tabs.map((item) => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</nav>
      {tab === 'Visão geral' && <>
        <div className="metric-grid"><Metric label="Interessados novos" value={newLeads} icon="users" hint="Aguardando primeiro contato"/><Metric label="Estudantes ativos" value={activeStudents} icon="book" hint="Acompanhamentos em andamento"/><Metric label="Entregas pendentes" value={pendingDeliveries} icon="calendar" hint="Planos em preparação"/><Metric label="Lembretes abertos" value={pendingReminders} icon="clock" hint="Próximos passos"/></div>
        <div className="dashboard-grid"><section className="panel-card"><div className="panel-title"><div><span className="eyebrow">ACOMPANHAMENTO</span><h2>Últimos interessados</h2></div><button className="subtle-link" onClick={() => setTab('Interessados')}>Ver todos <Icon name="arrow" size={14}/></button></div>{data.leads.length ? <div className="compact-list">{data.leads.slice(0, 4).map((l) => <div className="compact-row" key={l.id}><div className="person-avatar">{l.name.slice(0,1).toUpperCase()}</div><div className="compact-main"><strong>{l.name}</strong><small>{l.course}</small></div><StatusPill>{l.status}</StatusPill></div>)}</div> : <EmptyState text="Nenhum interessado por enquanto."/>}</section>
        <section className="panel-card"><div className="panel-title"><div><span className="eyebrow">PRÓXIMAS TAREFAS</span><h2>Lembretes</h2></div><button className="subtle-link" onClick={() => setTab('Lembretes')}>Ver todos <Icon name="arrow" size={14}/></button></div>{data.reminders.filter((r) => !r.done).slice(0, 4).map((r) => <div className="reminder-row" key={r.id}><button className={`round-check ${r.done ? 'checked' : ''}`} onClick={() => toggleReminder(r.id)} aria-label="Marcar lembrete como concluído">{r.done && <Icon name="check" size={13}/>}</button><div><strong>{r.title}</strong><small>{r.date}</small></div></div>)}{!data.reminders.filter((r) => !r.done).length && <EmptyState text="Tudo em dia por aqui!"/>}</section></div>
      </>}
      {tab === 'Interessados' && <section className="panel-card table-panel"><div className="panel-title"><div><span className="eyebrow">FUNIL DE CONTATO</span><h2>Interessados</h2></div><select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}><option>Todos</option><option>Novo</option><option>Em contato</option><option>Convertido</option></select></div><div className="table-scroll"><table><thead><tr><th>Nome</th><th>Objetivo</th><th>Contato</th><th>Status</th><th>Ações</th></tr></thead><tbody>{data.leads.filter((l) => filter === 'Todos' || l.status === filter).map((l) => <tr key={l.id}><td><strong>{l.name}</strong>{l.sample && <small className="sample-label">Demonstração</small>}</td><td>{l.course}<small>{l.goal}</small></td><td>{l.phone}</td><td><StatusPill>{l.status}</StatusPill></td><td><div className="table-actions">{l.status !== 'Convertido' && <button className="mini-action" onClick={() => convertLead(l)}>Converter em estudante</button>}{l.status === 'Novo' && <button className="mini-action muted-action" onClick={() => updateLeadStatus(l.id, 'Em contato')}>Marcar contato</button>}</div></td></tr>)}</tbody></table></div>{!data.leads.length && <EmptyState text="Os novos pedidos enviados pelo formulário aparecerão aqui."/>}</section>}
      {tab === 'Estudantes' && <section className="panel-card table-panel"><div className="panel-title"><div><span className="eyebrow">BASE DE CLIENTES</span><h2>Estudantes</h2></div><span className="muted-count">{data.students.length} cadastro(s)</span></div><div className="table-scroll"><table><thead><tr><th>Nome</th><th>Objetivo</th><th>Contato</th><th>Plano</th><th>Status</th></tr></thead><tbody>{data.students.map((s) => <tr key={s.id}><td><strong>{s.name}</strong>{s.sample && <small className="sample-label">Demonstração</small>}</td><td>{s.course}<small>{s.goal}</small></td><td>{s.phone}</td><td>{s.plan}</td><td><StatusPill>{s.status}</StatusPill></td></tr>)}</tbody></table></div>{!data.students.length && <EmptyState text="Converta um interessado para começar sua base de estudantes."/>}</section>}
      {tab === 'Entregas' && <section className="panel-card table-panel"><div className="panel-title"><div><span className="eyebrow">PLANOS E MATERIAIS</span><h2>Entregas</h2></div><div className="panel-title-actions"><span className="muted-count">{pendingDeliveries} pendente(s)</span><button className="button button-primary small-button" onClick={() => setShowDeliveryForm(!showDeliveryForm)} disabled={!data.students.length}><Icon name="plus" size={15}/> Nova entrega</button></div></div>{showDeliveryForm && <form className="reminder-form" onSubmit={addDelivery}><label>Estudante<select value={delivery.student} onChange={(e) => setDelivery((d) => ({ ...d, student: e.target.value }))} required>{data.students.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}</select></label><label>Nome da entrega<input value={delivery.title} onChange={(e) => setDelivery((d) => ({ ...d, title: e.target.value }))} placeholder="Ex.: Plano semanal" required /></label><label>Prazo<input type="date" value={delivery.due} onChange={(e) => setDelivery((d) => ({ ...d, due: e.target.value }))} required /></label><button className="button button-primary small-button" type="submit">Salvar</button></form>}<div className="table-scroll"><table><thead><tr><th>Entrega</th><th>Estudante</th><th>Prazo</th><th>Status</th><th>Ação</th></tr></thead><tbody>{data.deliveries.map((d) => <tr key={d.id}><td><strong>{d.title}</strong>{d.sample && <small className="sample-label">Demonstração</small>}</td><td>{d.student}</td><td>{d.due}</td><td><StatusPill>{d.status}</StatusPill></td><td>{d.status !== 'Entregue' && <button className="mini-action" onClick={() => updateDelivery(d.id, 'Entregue')}>Marcar como entregue</button>}</td></tr>)}</tbody></table></div>{!data.deliveries.length && <EmptyState text="As entregas combinadas com os estudantes aparecerão aqui."/>}</section>}
      {tab === 'Lembretes' && <section className="panel-card reminder-panel"><div className="panel-title"><div><span className="eyebrow">NÃO DEIXE PASSAR</span><h2>Lembretes</h2></div><button className="button button-primary small-button" onClick={() => setShowReminderForm(!showReminderForm)}><Icon name="plus" size={15}/> Novo lembrete</button></div>{showReminderForm && <form className="reminder-form" onSubmit={addReminder}><label>O que precisa ser feito?<input value={reminder.title} onChange={(e) => setReminder((r) => ({ ...r, title: e.target.value }))} placeholder="Ex.: enviar plano semanal" required /></label><label>Data<input type="date" value={reminder.date} onChange={(e) => setReminder((r) => ({ ...r, date: e.target.value }))} required /></label><button className="button button-primary small-button" type="submit">Salvar lembrete</button></form>}<div className="reminder-list">{data.reminders.map((r) => <div className={`reminder-item ${r.done ? 'is-done' : ''}`} key={r.id}><button className={`round-check ${r.done ? 'checked' : ''}`} onClick={() => toggleReminder(r.id)} aria-label="Alternar conclusão">{r.done && <Icon name="check" size={13}/>}</button><div><strong>{r.title}</strong><small>{r.date}{r.sample ? ' · Demonstração' : ''}</small></div><span className="reminder-state">{r.done ? 'Concluído' : 'Pendente'}</span></div>)}</div>{!data.reminders.length && <EmptyState text="Crie o primeiro lembrete para organizar seus próximos passos."/>}</section>}
      <p className="admin-footnote">Estuda em Dia · Painel demonstrativo de gestão de um serviço de planejamento de estudos.</p>
    </main>
  );
}

function Metric({ label, value, icon, hint }) {
  return <article className="metric-card"><span className="metric-icon"><Icon name={icon} size={19}/></span><div><span>{label}</span><strong>{value}</strong><small>{hint}</small></div></article>;
}
function EmptyState({ text }) { return <div className="empty-state"><span>✳</span><p>{text}</p></div>; }

export default function App() {
  const [view, setView] = useState('home');
  const [data, setData] = useState(readData);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }, [data]);

  function resetData() {
    if (window.confirm('Restaurar os dados de demonstração? Os registros adicionados neste navegador serão removidos.')) setData(demoData);
  }
  function addLead(lead) { setData((d) => ({ ...d, leads: [lead, ...d.leads] })); }

  return <div className="app-shell"><Header view={view} setView={setView}/>{view === 'home' ? <LandingPage onLeadCreated={addLead}/> : <AdminPanel data={data} setData={setData} resetData={resetData}/>}</div>;
}
