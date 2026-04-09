import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Building2,
  Wrench,
  Users,
  Shield,
  Zap,
  BarChart3,
  ArrowRight,
  Check,
  Star,
  ClipboardList,
  Bell,
  TrendingUp,
  ChevronRight,
  Home,
  Smartphone,
  Layers,
  Globe,
  LogIn,
} from "lucide-react";
import Link from "next/link";

/* ─── Data ─────────────────────────────────────────────────────── */

const navLinks = [
  { label: "Funcionalidades", href: "#features" },
  { label: "Preços", href: "#pricing" },
  { label: "Testemunhos", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const features = [
  {
    icon: BarChart3,
    title: "Dashboard para Gestores",
    description:
      "Visão global de todas as propriedades em tempo real. Acompanhe ocupação, receitas, pedidos em aberto e desempenho dos fornecedores a partir de um painel centralizado.",
    gradient: "from-indigo-500/20 to-violet-500/20",
    iconColor: "text-indigo-500 dark:text-indigo-400",
  },
  {
    icon: Smartphone,
    title: "Portal Mobile para Inquilinos",
    description:
      "Os seus inquilinos submetem pedidos de manutenção em menos de 60 segundos, com fotos e descrições, a partir de qualquer dispositivo. Sem chamadas, sem emails perdidos.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-500 dark:text-emerald-400",
  },
  {
    icon: Wrench,
    title: "Gestão de Fornecedores",
    description:
      "Crie a sua rede de confiança. Atribua trabalhos, compare orçamentos e avalie o desempenho de cada técnico — tudo num único fluxo automatizado.",
    gradient: "from-orange-500/20 to-amber-500/20",
    iconColor: "text-orange-500 dark:text-orange-400",
  },
  {
    icon: Shield,
    title: "Segurança Enterprise",
    description:
      "Controlo de acessos por papel (RBAC) com portais separados para gestores, inquilinos e fornecedores. Os seus dados estão sempre protegidos.",
    gradient: "from-rose-500/20 to-pink-500/20",
    iconColor: "text-rose-500 dark:text-rose-400",
  },
  {
    icon: Zap,
    title: "Notificações em Tempo Real",
    description:
      "Alertas instantâneos via email e notificações in-app. Todos os intervenientes são informados automaticamente em cada etapa do processo.",
    gradient: "from-yellow-500/20 to-amber-500/20",
    iconColor: "text-yellow-500 dark:text-yellow-400",
  },
  {
    icon: Layers,
    title: "Relatórios & Análise",
    description:
      "Tome decisões baseadas em dados. Relatórios completos de custos, tendências de manutenção e desempenho financeiro por propriedade.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500 dark:text-blue-400",
  },
];

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Inquilino submete um pedido",
    description:
      "Em menos de 60 segundos, com fotos incluídas. A partir de qualquer dispositivo.",
  },
  {
    icon: Bell,
    step: "02",
    title: "Gestor é notificado",
    description:
      "Recebe o alerta, analisa o pedido e atribui a um fornecedor com um clique.",
  },
  {
    icon: TrendingUp,
    step: "03",
    title: "Resolução monitorizada",
    description:
      "Acompanhe o progresso em tempo real. Feche o ticket e recolha feedback do inquilino.",
  },
];

const stats = [
  { value: "+10 000", label: "Propriedades geridas" },
  { value: "98%", label: "Satisfação dos inquilinos" },
  { value: "< 4h", label: "Resolução média" },
  { value: "99.9%", label: "Uptime da plataforma" },
];

const partners = [
  "Urban Living Co.",
  "Roberts Properties",
  "Park Management",
  "Lisbon Estates",
  "Prime Realty",
  "Atlas Housing",
];

const testimonials = [
  {
    quote:
      "O PropFlow transformou a forma como gerimos as nossas 50+ propriedades. O que antes levava horas, agora leva minutos.",
    author: "Sarah Chen",
    role: "Property Manager, Urban Living Co.",
    rating: 5,
    initials: "SC",
    gradient: "from-indigo-400 to-violet-400",
  },
  {
    quote:
      "O rastreamento de manutenção por si só poupou-nos inúmeras dores de cabeça. Os nossos inquilinos adoram a transparência.",
    author: "Michael Roberts",
    role: "Owner, Roberts Properties",
    rating: 5,
    initials: "MR",
    gradient: "from-emerald-400 to-teal-400",
  },
  {
    quote:
      "Finalmente uma ferramenta de gestão de propriedades que realmente percebe o que os gestores precisam. Altamente recomendada.",
    author: "Jessica Park",
    role: "Directora, Park Management Group",
    rating: 5,
    initials: "JP",
    gradient: "from-rose-400 to-pink-400",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "Grátis",
    description: "Perfeito para começar",
    features: [
      "Até 5 propriedades",
      "Rastreamento básico de manutenção",
      "Notificações por email",
      "Portal do inquilino",
      "Suporte da comunidade",
    ],
    highlighted: false,
    cta: "Começar grátis",
  },
  {
    name: "Professional",
    price: "€29",
    period: "/mês",
    description: "Para gestores em crescimento",
    features: [
      "Propriedades ilimitadas",
      "Analytics avançados",
      "Gestão de fornecedores",
      "Suporte prioritário",
      "Branding personalizado",
      "Acesso à API",
    ],
    highlighted: true,
    cta: "Começar agora",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Para grandes organizações",
    features: [
      "Tudo do Professional",
      "Account manager dedicado",
      "Integrações personalizadas",
      "SLA garantido",
      "Opção on-premise",
      "Formação & onboarding",
    ],
    highlighted: false,
    cta: "Falar com vendas",
  },
];

const faqs = [
  {
    question: "Quando estará disponível o PropFlow?",
    answer:
      "Estamos em desenvolvimento ativo e planeamos lançar o acesso antecipado nos próximos meses. Junte-se à lista de espera para ser o primeiro a saber.",
  },
  {
    question: "Existe um plano gratuito?",
    answer:
      "Sim! O plano Starter é gratuito e suporta até 5 propriedades — perfeito para proprietários que estão a começar.",
  },
  {
    question: "Posso usar o PropFlow se gerir muitas propriedades?",
    answer:
      "Absolutamente. O plano Professional suporta propriedades ilimitadas e o Enterprise é desenhado para grandes organizações com necessidades personalizadas.",
  },
  {
    question: "Como funciona a lista de espera?",
    answer:
      "Registe-se com o seu email abaixo. Quando abrirmos o acesso antecipado, os membros da lista de espera obtêm prioridade e um desconto exclusivo de lançamento.",
  },
  {
    question: "O que distingue o PropFlow de outras ferramentas?",
    answer:
      "O PropFlow foi construído para as três partes da relação de gestão imobiliária: gestores, inquilinos e fornecedores — com portais separados e dedicados a cada um.",
  },
];

/* ─── PropFlow SVG Logo ─────────────────────────────────────────── */

function PropFlowLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { container: "h-7 w-7", icon: 14, text: "text-base" },
    md: { container: "h-8 w-8", icon: 16, text: "text-lg" },
    lg: { container: "h-10 w-10", icon: 20, text: "text-xl" },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${s.container} rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/30 shrink-0`}
      >
        <svg
          width={s.icon}
          height={s.icon}
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* House shape */}
          <path
            d="M3 9.5L10 3L17 9.5V17H13V12H7V17H3V9.5Z"
            fill="currentColor"
            className="text-primary-foreground"
            opacity="0.9"
          />
          {/* Accent dot */}
          <circle cx="14.5" cy="5.5" r="2.5" fill="currentColor" className="text-primary-foreground" opacity="1" />
        </svg>
      </div>
      <span className={`font-semibold tracking-tight ${s.text} font-heading`}>
        PropFlow
      </span>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────── */

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Navigation ─────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <PropFlowLogo size="md" />

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="#"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "hidden sm:flex gap-1.5 text-muted-foreground hover:text-foreground"
              )}
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>
            <a
              href="#waitlist"
              className={cn(
                buttonVariants({ size: "sm" }),
                "gap-1.5 shadow-md shadow-primary/20 hover:shadow-primary/30 transition-shadow"
              )}
            >
              Começar Agora
              <ChevronRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-24 px-4 sm:px-6 overflow-hidden">
        {/* Background grid */}
        <div
          className="absolute inset-0 -z-10 opacity-30 dark:opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, hsl(var(--border)) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Hero glow orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-3xl -z-10 bg-primary/8 animate-glow" />
        <div className="absolute top-20 left-1/4 w-[400px] h-[300px] rounded-full blur-3xl -z-10 bg-violet-500/5" />
        <div className="absolute top-10 right-1/4 w-[350px] h-[250px] rounded-full blur-3xl -z-10 bg-indigo-400/5" />

        <div className="relative max-w-7xl mx-auto text-center">
          {/* Badge */}
          <Badge
            variant="outline"
            className="mb-8 gap-2 py-1.5 px-4 text-primary border-primary/30 bg-primary/8 backdrop-blur-sm hover:bg-primary/12 transition-colors cursor-default"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Acesso antecipado em breve
          </Badge>

          {/* Headline */}
          <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-balance max-w-4xl mx-auto leading-[1.08]">
            A Gestão de Propriedades,{" "}
            <span className="gradient-text">Reimaginada.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-7 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
            Automatize pedidos de manutenção, reduza trabalho manual e ofereça
            uma experiência premium aos seus inquilinos —{" "}
            <span className="text-foreground font-medium">tudo num só lugar.</span>
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#waitlist"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full sm:w-auto gap-2 h-13 px-8 text-base shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5"
              )}
            >
              Começar Agora
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:w-auto h-13 px-8 text-base border-border/60 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
              )}
            >
              Ver Demo
            </a>
          </div>

          <p className="mt-5 text-sm text-muted-foreground">
            Grátis para aderir · Acesso prioritário · Sem cartão de crédito
          </p>
        </div>

        {/* ── Dashboard Mockup ── */}
        <div className="relative mt-20 max-w-5xl mx-auto animate-float">
          {/* Glow behind mockup */}
          <div className="absolute inset-0 bg-primary/15 blur-3xl rounded-3xl -z-10 scale-95" />

          <div className="rounded-2xl border border-border/60 bg-card shadow-2xl shadow-primary/15 overflow-hidden backdrop-blur-sm">
            {/* Top gradient line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/40 backdrop-blur-sm">
              <div className="h-3 w-3 rounded-full bg-red-400/70" />
              <div className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <div className="h-3 w-3 rounded-full bg-green-400/70" />
              <div className="ml-4 flex-1 max-w-xs h-6 rounded-lg bg-background/60 border border-border/50 text-xs flex items-center px-3 text-muted-foreground gap-2">
                <Globe className="h-3 w-3 shrink-0" />
                app.propflow.io/dashboard
              </div>
            </div>

            {/* Dashboard content */}
            <div className="bg-muted/20 p-5 grid grid-cols-3 gap-4">
              {/* Stat cards */}
              {[
                { label: "Pedidos Abertos", value: "12", color: "text-yellow-500 dark:text-yellow-400", bg: "bg-yellow-500/10" },
                { label: "Propriedades", value: "48", color: "text-primary", bg: "bg-primary/10" },
                { label: "Resolvidos este Mês", value: "94", color: "text-emerald-500 dark:text-emerald-400", bg: "bg-emerald-500/10" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="bg-card border border-border/60 rounded-xl p-4 flex flex-col gap-2 hover:shadow-md transition-shadow"
                >
                  <p className="text-xs text-muted-foreground">{card.label}</p>
                  <p className={`text-3xl font-bold font-heading ${card.color}`}>
                    {card.value}
                  </p>
                  <div className={`h-1.5 rounded-full ${card.bg} w-3/4`} />
                </div>
              ))}

              {/* Recent requests */}
              <div className="col-span-2 bg-card border border-border/60 rounded-xl p-4">
                <p className="text-xs font-semibold mb-3 text-foreground/80">Pedidos Recentes</p>
                <div className="space-y-2.5">
                  {[
                    { title: "Torneira a pingar – Unidade 4B", status: "Em curso", color: "text-yellow-500 dark:text-yellow-400", dot: "bg-yellow-500" },
                    { title: "Aquecedor avariado – Unidade 2A", status: "Aberto", color: "text-red-500 dark:text-red-400", dot: "bg-red-500" },
                    { title: "Fechadura – Unidade 7C", status: "Resolvido", color: "text-emerald-500 dark:text-emerald-400", dot: "bg-emerald-500" },
                  ].map((req) => (
                    <div
                      key={req.title}
                      className="flex items-center justify-between text-xs py-2 border-b border-border/40 last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${req.dot}`} />
                        <span className="text-muted-foreground">{req.title}</span>
                      </div>
                      <span className={`font-semibold ${req.color}`}>
                        {req.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active vendors */}
              <div className="bg-card border border-border/60 rounded-xl p-4">
                <p className="text-xs font-semibold mb-3 text-foreground/80">Fornecedores Ativos</p>
                <div className="space-y-2">
                  {[
                    { name: "Plumbing Co.", rating: "★ 4.9" },
                    { name: "HVAC Pro", rating: "★ 4.7" },
                    { name: "ElectriFix", rating: "★ 5.0" },
                  ].map((v) => (
                    <div
                      key={v.name}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                        {v.name}
                      </div>
                      <span className="text-yellow-500 dark:text-yellow-400 text-[10px]">{v.rating}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats / Social Proof ─────────────────────────────────── */}
      <section className="py-14 px-4 sm:px-6 border-y border-border/50 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Partner logos strip */}
          <div className="border-t border-border/40 pt-10">
            <p className="text-xs text-center text-muted-foreground/70 uppercase tracking-widest mb-6">
              Confiado por imobiliárias líderes
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground/80 transition-colors"
                >
                  <Home className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-medium">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ────────────────────────────────────────── */}
      <section id="how-it-works" className="py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4 text-primary border-primary/30 bg-primary/5">
              Processo simples
            </Badge>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
              Do pedido à resolução
              <br />
              <span className="gradient-text">em 3 passos simples</span>
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Um fluxo optimizado que mantém todos informados e o trabalho a fluir sem fricção.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-14 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20" />

            {steps.map((step, i) => (
              <div key={step.step} className="relative text-center group">
                <div className="inline-flex items-center justify-center h-28 w-28 rounded-2xl bg-card border border-border/60 mx-auto mb-6 relative shadow-lg shadow-primary/5 group-hover:border-primary/40 group-hover:shadow-primary/10 transition-all duration-300">
                  <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <span className="absolute -top-3 -right-3 font-heading text-xs font-bold bg-primary text-primary-foreground rounded-full h-7 w-7 flex items-center justify-center shadow-md shadow-primary/30">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────── */}
      <section id="features" className="py-28 px-4 sm:px-6 bg-muted/20 relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl -translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4 text-primary border-primary/30 bg-primary/5">
              Funcionalidades
            </Badge>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
              Tudo o que precisa para{" "}
              <span className="gradient-text">gerir o seu portfólio</span>
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Funcionalidades poderosas desenhadas para gestores de propriedades modernos — e para todos os que trabalham consigo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={cn(
                  "group relative bg-card border border-border/60 rounded-2xl p-6 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/8 transition-all duration-300 hover:-translate-y-1 overflow-hidden",
                  i === 0 ? "md:col-span-2 lg:col-span-1" : ""
                )}
              >
                {/* Card gradient overlay on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className={`relative h-12 w-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
                </div>
                <h3 className="relative font-heading font-bold text-lg mb-3">{feature.title}</h3>
                <p className="relative text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────── */}
      <section id="testimonials" className="py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4 text-primary border-primary/30 bg-primary/5">
              Testemunhos
            </Badge>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
              Adorado pelos{" "}
              <span className="gradient-text">gestores de propriedades</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              Veja o que os nossos beta testers têm a dizer.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="group relative bg-card border border-border/60 rounded-2xl p-6 flex flex-col gap-4 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/8 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent rounded-t-2xl" />

                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-sm leading-relaxed flex-1 text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                  <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-md`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ─────────────────────────────────────────────── */}
      <section id="pricing" className="py-28 px-4 sm:px-6 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4 text-primary border-primary/30 bg-primary/5">
              Preços
            </Badge>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
              Preços simples e{" "}
              <span className="gradient-text">transparentes</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              Preços de lançamento — junte-se à lista de espera para garantir a sua tarifa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "relative bg-card rounded-2xl flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1",
                  plan.highlighted
                    ? "border-2 border-primary shadow-2xl shadow-primary/20 hover:shadow-primary/30"
                    : "border border-border/60 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/8"
                )}
              >
                {/* Highlighted top gradient */}
                {plan.highlighted && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-400 via-primary to-violet-400 animate-gradient" />
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-primary text-primary-foreground text-xs font-bold rounded-full shadow-lg shadow-primary/30 z-10">
                      Mais Popular
                    </div>
                  </>
                )}

                <div className={cn("p-7 flex flex-col flex-1", plan.highlighted ? "pt-10" : "")}>
                  <div className="mb-6">
                    <h3 className="font-heading font-bold text-xl">{plan.name}</h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="font-heading text-4xl font-extrabold">{plan.price}</span>
                      {"period" in plan && plan.period && (
                        <span className="text-muted-foreground text-sm">{plan.period}</span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                  </div>

                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm">
                        <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#waitlist"
                    className={cn(
                      buttonVariants({
                        variant: plan.highlighted ? "default" : "outline",
                        size: "lg",
                      }),
                      "w-full transition-all duration-200",
                      plan.highlighted && "shadow-lg shadow-primary/25 hover:shadow-primary/40"
                    )}
                  >
                    {plan.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <section id="faq" className="py-28 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-primary border-primary/30 bg-primary/5">
              FAQ
            </Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight">
              Perguntas Frequentes
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="group bg-card border border-border/60 rounded-2xl p-6 hover:border-primary/30 hover:shadow-md transition-all duration-200">
                <p className="font-heading font-bold mb-2.5 group-hover:text-primary transition-colors">{faq.question}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Waitlist CTA ─────────────────────────────────────────── */}
      <section id="waitlist" className="py-28 px-4 sm:px-6 relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 -z-10 opacity-25 dark:opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, hsl(var(--border)) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/10 rounded-full blur-3xl -z-10 animate-glow" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-violet-500/8 rounded-full blur-3xl -z-10" />

        <div className="relative max-w-lg mx-auto text-center">
          <Badge
            variant="outline"
            className="mb-8 gap-2 py-1.5 px-4 text-primary border-primary/30 bg-primary/8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Lugares de acesso antecipado limitados
          </Badge>

          <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-balance">
            Seja o primeiro a{" "}
            <span className="gradient-text">ter acesso</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Junte-se a centenas de gestores de propriedades já na lista de espera. Os membros de acesso antecipado recebem onboarding prioritário e um desconto especial de lançamento.
          </p>

          <div className="mt-10 bg-card border border-border/60 rounded-2xl p-8 shadow-xl shadow-primary/8 text-left backdrop-blur-sm">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent rounded-t-2xl" />
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="border-t border-border/50 py-14 px-4 sm:px-6 bg-muted/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <PropFlowLogo size="md" />
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
                A plataforma moderna para gestores de propriedades que querem automatizar, escalar e encantar os seus inquilinos.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-muted-foreground">Todos os sistemas operacionais</span>
              </div>
            </div>

            {/* Product links */}
            <div>
              <p className="font-heading font-bold text-sm mb-4">Produto</p>
              <div className="space-y-3">
                {[
                  { label: "Funcionalidades", href: "#features" },
                  { label: "Preços", href: "#pricing" },
                  { label: "Testemunhos", href: "#testimonials" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Changelog", href: "#" },
                ].map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other links */}
            <div>
              <p className="font-heading font-bold text-sm mb-4">Empresa</p>
              <div className="space-y-3">
                {[
                  { label: "Sobre Nós", href: "#" },
                  { label: "Contacto", href: "#" },
                  { label: "Privacidade", href: "#" },
                  { label: "Termos de Serviço", href: "#" },
                  { label: "RGPD", href: "#" },
                ].map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} PropFlow. Todos os direitos reservados.
            </p>
            <p className="text-xs text-muted-foreground/60">
              Feito com ❤️ em Portugal
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
