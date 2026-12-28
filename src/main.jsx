import React from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import { Scissors, CalendarDays, Users, LayoutDashboard, Wallet, Settings, Bell, Plus, Clock, TrendingUp } from "lucide-react";
import "./style.css";

const supabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  ? createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)
  : null;

function App() {
  const [active, setActive] = React.useState("Visão geral");
  const [services, setServices] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let mounted = true;
    async function loadServices() {
      if (supabase) {
        const { data, error } = await supabase.from("services")
          .select("id,name,price,duration_minutes").eq("active", true).order("name");
        if (mounted && !error) setServices(data || []);
      }
      if (mounted) setLoading(false);
    }
    loadServices();
    return () => { mounted = false; };
  }, []);

  const nav = [
    ["Visão geral", LayoutDashboard], ["Agendamentos", CalendarDays],
    ["Clientes", Users], ["Serviços", Scissors], ["Financeiro", Wallet],
    ["Configurações", Settings]
  ];

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Scissors size={22}/></div><div><b>BARBEARIA <span>PRO</span></b><small>GESTÃO INTELIGENTE</small></div></div>
      <div className="workspace"><i/> PAINEL ADMINISTRATIVO</div>
      <nav>{nav.map(([label, Icon]) => <button key={label} className={active === label ? "nav active" : "nav"} onClick={() => setActive(label)}><Icon size={18}/>{label}</button>)}</nav>
      <div className="sidebar-bottom"><div className="avatar">BP</div><div><b>Administrador</b><small>Minha barbearia</small></div><Settings size={17}/></div>
    </aside>
    <main className="main">
      <header><div className="crumb">Painel <span>/</span> <b>{active}</b></div><div className="header-right"><Bell size={19}/><div className="avatar small">BP</div></div></header>
      <section className="content">
        <div className="welcome"><div><div className="eyebrow">PAINEL DE CONTROLE</div><h1>{active === "Visão geral" ? "Bem-vindo à sua barbearia 👋" : active}</h1><p>Organize seus atendimentos e acompanhe os resultados do seu negócio.</p></div><button className="primary"><Plus size={17}/> Novo agendamento</button></div>
        <div className="stats">
          <article className="stat"><div className="stat-top"><span>AGENDAMENTOS HOJE</span><CalendarDays/></div><strong>—</strong><small>Dados reais aparecerão aqui</small></article>
          <article className="stat"><div className="stat-top"><span>FATURAMENTO DO DIA</span><Wallet/></div><strong>R$ 0,00</strong><small>Registre suas vendas</small></article>
          <article className="stat"><div className="stat-top"><span>CLIENTES CADASTRADOS</span><Users/></div><strong>—</strong><small>Base de clientes</small></article>
          <article className="stat"><div className="stat-top"><span>TICKET MÉDIO</span><TrendingUp/></div><strong>R$ 0,00</strong><small>Por atendimento</small></article>
        </div>
        <div className="columns">
          <section className="panel"><div className="panel-head"><div><h2>Agenda de hoje</h2><p>Próximos atendimentos</p></div><CalendarDays/></div><div className="empty"><Clock size={25}/><b>Sua agenda aparecerá aqui</b><span>Quando os agendamentos forem cadastrados, você poderá acompanhá-los nesta área.</span></div></section>
          <section className="panel"><div className="panel-head"><div><h2>Serviços cadastrados</h2><p>Dados sincronizados com Supabase</p></div><Scissors/></div>{loading ? <p>Carregando...</p> : services.length ? services.map(s => <div className="service-row" key={s.id}><div><b>{s.name}</b><small><Clock size={12}/> {s.duration_minutes} minutos</small></div><strong>R$ {Number(s.price).toFixed(2).replace(".", ",")}</strong></div>) : <div className="empty"><Scissors size={25}/><b>Nenhum serviço cadastrado</b><span>Cadastre os serviços para começar.</span></div>}</section>
        </div>
        <footer>BARBEARIA PRO <span>•</span> Gestão simples, negócio forte.</footer>
      </section>
    </main>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
