import { useState, useEffect } from 'react'
import {
  Zap,
  Camera,
  Flame,
  Wifi,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Menu,
  X,
  CheckCircle,
  ArrowRight,
  Shield,
  Award,
  Clock,
  Users,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#servicos', label: 'Serviços' },
    { href: '#sobre', label: 'Sobre Nós' },
    { href: '#contactos', label: 'Contactos' },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/30 border-b border-slate-800/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative flex-shrink-0">
              <div className="w-9 h-9 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-center justify-center group-hover:bg-amber-500/20 transition-all duration-200">
                <Zap className="w-5 h-5 text-amber-400" />
              </div>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            </div>
            <div className="leading-none">
              <span className="block text-white font-extrabold text-base tracking-tight">
                Pirilampo
              </span>
              <span className="block text-amber-400 font-bold text-xs tracking-widest uppercase">
                Frenético
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-400 hover:text-amber-400 text-sm font-medium tracking-wide transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-200" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#contactos"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/25 hover:-translate-y-px"
            >
              Pedir Orçamento
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-300 hover:text-white p-2 rounded-lg hover:bg-slate-800/50 transition-colors"
            aria-label="Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-slate-900/98 backdrop-blur-md border-t border-slate-700/40 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-slate-300 hover:text-amber-400 hover:bg-slate-800/50 font-medium text-sm rounded-lg mx-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="px-4 pt-2">
              <a
                href="#contactos"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm px-5 py-3 rounded-lg transition-all"
              >
                Pedir Orçamento
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Fundo com imagem subtil */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1920&q=70&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/95 to-slate-900" />
      </div>

      {/* Brilhos atmosféricos */}
      <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/4 rounded-full blur-3xl pointer-events-none" />

      {/* Grelha decorativa */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,158,11,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-12">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-semibold px-4 py-2 rounded-full mb-8 tracking-widest uppercase">
          <Zap className="w-3.5 h-3.5" />
          Certificados · Setúbal e Região
        </div>

        {/* Título */}
        <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-extrabold text-white leading-[1.1] mb-6">
          Energia Segura e{' '}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
              Proteção Inteligente
            </span>
            <span className="absolute -inset-1 bg-gradient-to-r from-amber-500/10 to-orange-500/10 blur-xl rounded-lg" aria-hidden="true" />
          </span>{' '}
          para o seu Espaço
        </h1>

        {/* Subtítulo */}
        <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Especialistas em instalações elétricas, videovigilância, alarmes, deteção de incêndios e telecomunicações. Soluções certificadas para habitação e empresas.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#contactos"
            className="inline-flex items-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-base sm:text-lg px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-amber-500/30 hover:-translate-y-0.5 w-full sm:w-auto justify-center"
          >
            Pedir Orçamento Gratuito
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 font-semibold text-base sm:text-lg px-8 py-4 rounded-xl transition-all duration-200 hover:bg-slate-800/40 w-full sm:w-auto justify-center"
          >
            Ver Serviços
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>

        {/* Indicadores de confiança */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-slate-500 text-sm">
          {[
            { icon: Award, label: 'Certificados ITED' },
            { icon: Clock, label: 'Resposta Rápida' },
            { icon: Shield, label: 'Trabalho Garantido' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-amber-500/70" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Seta scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-amber-400" />
        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" />
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SERVIÇOS
───────────────────────────────────────────── */
function Servicos() {
  const services = [
    {
      icon: Zap,
      accent: 'amber',
      title: 'Instalações Elétricas',
      description:
        'Projetos e instalações elétricas residenciais, comerciais e industriais. Quadros elétricos, redes internas e certificações de conformidade com total segurança.',
      features: ['Habitação e Comércio', 'Quadros Elétricos', 'Certificação Legal'],
    },
    {
      icon: Camera,
      accent: 'blue',
      title: 'Videovigilância e Alarmes',
      description:
        'Sistemas de CCTV e alarmes para proteção 24 horas por dia. Câmeras IP de alta definição, gravadores digitais e painéis de intrusão monitorados.',
      features: ['Câmeras IP HD/4K', 'Alarmes de Intrusão', 'Monitorização Remota'],
    },
    {
      icon: Flame,
      accent: 'orange',
      title: 'Deteção de Incêndios',
      description:
        'Sistemas certificados de prevenção e deteção de incêndios. Centrais de alarme, detetores de fumo e temperatura, conformes à norma EN 54.',
      features: ['Centrais de Alarme', 'Detetores Certificados', 'Manutenção Periódica'],
    },
    {
      icon: Wifi,
      accent: 'indigo',
      title: 'Telecomunicações',
      description:
        'Infraestrutura de rede estruturada, cablagem ITED/ITUR, fibra ótica e sistemas de comunicação para empresas, habitações e condomínios.',
      features: ['Redes Estruturadas', 'Fibra Ótica', 'ITED/ITUR Certificado'],
    },
  ]

  const palette = {
    amber: {
      ring: 'border-amber-500/20',
      iconBg: 'bg-amber-500/10',
      icon: 'text-amber-400',
      shadow: 'hover:shadow-amber-500/10',
      tag: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      line: 'from-amber-500',
    },
    blue: {
      ring: 'border-blue-500/20',
      iconBg: 'bg-blue-500/10',
      icon: 'text-blue-400',
      shadow: 'hover:shadow-blue-500/10',
      tag: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      line: 'from-blue-500',
    },
    orange: {
      ring: 'border-orange-500/20',
      iconBg: 'bg-orange-500/10',
      icon: 'text-orange-400',
      shadow: 'hover:shadow-orange-500/10',
      tag: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      line: 'from-orange-500',
    },
    indigo: {
      ring: 'border-indigo-500/20',
      iconBg: 'bg-indigo-500/10',
      icon: 'text-indigo-400',
      shadow: 'hover:shadow-indigo-500/10',
      tag: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      line: 'from-indigo-500',
    },
  }

  return (
    <section id="servicos" className="py-24 bg-slate-950 relative">
      {/* Divisória superior subtil */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <span className="text-amber-400 font-semibold text-xs tracking-widest uppercase">
            O Que Fazemos
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Soluções Integradas para{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              Cada Necessidade
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Cobrimos todas as áreas técnicas do seu projeto, do início ao fim, com equipas
            especializadas e materiais certificados.
          </p>
        </div>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const c = palette[service.accent]
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className={`group relative bg-slate-900 border ${c.ring} rounded-2xl p-6 hover:shadow-2xl ${c.shadow} transition-all duration-300 hover:-translate-y-1.5 flex flex-col`}
              >
                {/* Linha de cor no topo */}
                <div
                  className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${c.line} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Ícone */}
                <div className={`inline-flex items-center justify-center w-12 h-12 ${c.iconBg} rounded-xl mb-5 flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${c.icon}`} />
                </div>

                <h3 className="text-white font-bold text-lg mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${c.tag}`}
                    >
                      <CheckCircle className="w-3 h-3" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SOBRE NÓS
───────────────────────────────────────────── */
function Sobre() {
  const stats = [
    { value: '+10', label: 'Anos de Experiência', icon: Award },
    { value: '+500', label: 'Projetos Concluídos', icon: CheckCircle },
    { value: '24/7', label: 'Suporte Técnico', icon: Clock },
    { value: '100%', label: 'Trabalho Certificado', icon: Shield },
  ]

  const valores = [
    'Técnicos certificados e com formação contínua',
    'Materiais de qualidade e conformes com a norma',
    'Orçamentos claros e sem surpresas',
    'Presença local com conhecimento da região',
  ]

  return (
    <section id="sobre" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Brilhos decorativos */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Divisória superior */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Texto */}
          <div>
            <span className="text-amber-400 font-semibold text-xs tracking-widest uppercase">
              Sobre Nós
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Profissionalismo e Proximidade{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                ao seu Lado
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-slate-400 leading-relaxed text-base">
              <p>
                A <strong className="text-white font-semibold">Pirilampo Frenético</strong> é
                uma empresa sediada em Vale da Amoreira, Setúbal, especializada em soluções
                técnicas integradas para habitação, comércio e indústria.
              </p>
              <p>
                Sob a liderança de{' '}
                <strong className="text-white font-semibold">José Borja</strong>, a nossa
                equipa alia rigor técnico a um atendimento verdadeiramente personalizado,
                acompanhando cada cliente desde o projeto inicial até à instalação final e ao
                acompanhamento pós-obra.
              </p>
              <p>
                Acreditamos que a confiança se constrói com trabalho honesto, soluções
                duradouras e um serviço que vai além das expectativas — seja numa
                residência, num escritório ou numa unidade industrial.
              </p>
            </div>

            {/* Lista de valores */}
            <ul className="mt-6 space-y-2.5">
              {valores.map((v) => (
                <li key={v} className="flex items-start gap-3 text-slate-400 text-sm">
                  <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contactos"
              className="inline-flex items-center gap-2 mt-8 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-3.5 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/25 hover:-translate-y-px"
            >
              Fale Connosco
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="bg-slate-800/50 border border-slate-700/40 rounded-2xl p-6 text-center hover:border-amber-500/20 transition-colors duration-200 group"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 bg-amber-500/10 rounded-xl mb-3 group-hover:bg-amber-500/15 transition-colors">
                  <Icon className="w-5 h-5 text-amber-400" />
                </div>
                <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-1">
                  {value}
                </div>
                <div className="text-slate-400 text-xs font-medium leading-snug">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   CTA FINAL
───────────────────────────────────────────── */
function CTAFinal() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Fundo gradiente */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500 via-amber-500 to-orange-500" />

      {/* Padrão de grelha */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Brilhos */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-slate-900/20 rounded-2xl mb-6 mx-auto">
          <Zap className="w-7 h-7 text-slate-900/70" />
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
          Pronto para um Orçamento Sem Compromisso?
        </h2>
        <p className="text-slate-800 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Entre em contacto agora mesmo. Respondemos rapidamente e deslocamo-nos até si para
          avaliar a sua situação pessoalmente.
        </p>

        <a
          href="tel:+351961915906"
          className="inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xl px-10 py-5 rounded-2xl transition-all duration-200 hover:shadow-2xl hover:shadow-slate-900/40 hover:-translate-y-0.5 group"
        >
          <Phone className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
          +351 961 915 906
        </a>

        <p className="mt-6 text-slate-800/70 text-sm">
          Ou contacte por email:{' '}
          <a
            href="mailto:jose.borja@netcabo.pt"
            className="underline underline-offset-2 hover:text-slate-900 font-semibold transition-colors"
          >
            jose.borja@netcabo.pt
          </a>
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
  const serviceLinks = [
    'Instalações Elétricas',
    'Videovigilância e Alarmes',
    'Deteção de Incêndios',
    'Telecomunicações',
  ]

  return (
    <footer id="contactos" className="bg-slate-950 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <span className="block text-white font-extrabold text-base tracking-tight">
                  Pirilampo
                </span>
                <span className="block text-amber-400 font-bold text-xs tracking-widest uppercase">
                  Frenético
                </span>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Instalações elétricas, videovigilância, alarmes, deteção de incêndios e
              telecomunicações. Soluções certificadas em Setúbal.
            </p>
            <div className="mt-4 space-y-1">
              <p className="text-slate-600 text-xs">NIF: 515 159 662</p>
              <p className="text-slate-600 text-xs">Gerente: José Tchuda Pereira de Borja</p>
            </div>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wide mb-5 uppercase">
              Serviços
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#servicos"
                    className="flex items-center gap-2 text-slate-500 hover:text-amber-400 text-sm transition-colors duration-200 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/40 group-hover:text-amber-400 transition-colors" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contactos */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wide mb-5 uppercase">
              Contactos
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-500/70 flex-shrink-0 mt-0.5" />
                <span className="text-slate-500 text-sm leading-snug">
                  Rua José Pedro Nunes, 46 1ºEsq.
                  <br />
                  Bairro Vale da Amoreira Novo
                  <br />
                  2835-259 Vale da Amoreira, Setúbal
                </span>
              </li>
              <li>
                <a
                  href="tel:+351961915906"
                  className="flex items-center gap-3 text-slate-500 hover:text-amber-400 text-sm transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 text-amber-500/70 flex-shrink-0" />
                  +351 961 915 906
                </a>
              </li>
              <li>
                <a
                  href="mailto:jose.borja@netcabo.pt"
                  className="flex items-center gap-3 text-slate-500 hover:text-amber-400 text-sm transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 text-amber-500/70 flex-shrink-0" />
                  jose.borja@netcabo.pt
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Linha divisória + Copyright */}
        <div className="border-t border-slate-800/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-600 text-xs">
          <p>
            &copy; {new Date().getFullYear()} Pirilampo Frenético. Todos os direitos
            reservados.
          </p>
          <p className="text-center">
            Desenvolvido com precisão técnica · Setúbal, Portugal
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────── */
export default function App() {
  return (
    <div className="bg-slate-950 min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Servicos />
      <Sobre />
      <CTAFinal />
      <Footer />
    </div>
  )
}
