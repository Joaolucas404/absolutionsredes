import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Header, whatsappLink } from './components/Header';
import { Reveal } from './components/Reveal';
import { SectionTitle } from './components/SectionTitle';
import {
  contact,
  coverage,
  differentials,
  projects,
  services,
  stats,
  testimonials,
  trustItems,
} from './data/siteData';

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white pt-28">
      <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(90deg,rgba(248,250,252,0.95),rgba(255,255,255,0.6),rgba(238,246,255,0.65))]" />
      <div className="relative mx-auto grid min-h-[690px] max-w-7xl items-center gap-12 px-5 py-14 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <Reveal>
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.28em] text-brand-500">AB Solutions Redes</p>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] text-ink md:text-6xl">
              Conectividade que conecta.
              <span className="block text-brand-700">Soluções que transformam.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              Soluções completas em redes, Wi-Fi, CFTV, infraestrutura de TI e suporte técnico para empresas e
              residências.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contato" className="btn-primary justify-center">
                Solicitar orçamento
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-secondary justify-center">
                <MessageCircle className="h-4 w-4" />
                Falar no WhatsApp
              </a>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map(([label, text]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <strong className="block text-lg text-brand-700">{label}</strong>
                  <span className="mt-1 block text-sm leading-5 text-slate-500">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] border border-brand-100 bg-white/50 shadow-premium" />
            <img
              src="/assets/network-hero.png"
              alt="Equipamentos de rede, switches, access points, cabeamento e segurança eletrônica"
              className="relative aspect-[5/4] w-full rounded-[1.5rem] object-cover"
              loading="eager"
            />
            <div className="absolute bottom-5 left-5 right-5 grid gap-3 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-soft backdrop-blur md:grid-cols-4">
              {trustItems.map(([Icon, label]) => (
                <div key={label} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Icon className="h-4 w-4 shrink-0 text-brand-500" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const SelectedIcon = selectedService?.icon;

  return (
    <section id="servicos" className="section bg-mist">
      <Reveal>
        <SectionTitle
          eyebrow="Serviços"
          title="Soluções completas para conectar, proteger e impulsionar."
          text="Projetos técnicos com acabamento profissional, documentação clara e foco na continuidade da operação."
        />
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {services.map((service, index) => {
          const { icon: Icon, title, text } = service;

          return (
            <Reveal key={title} delay={index * 0.04}>
              <button
                type="button"
                onClick={() => setSelectedService(service)}
                className="group flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-7 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-100 hover:shadow-premium focus:outline-none focus:ring-4 focus:ring-brand-100"
                aria-label={`Ver detalhes sobre ${title}`}
              >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-ink">{title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{text}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-bold text-brand-500">
                Ver detalhes <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/55 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-premium sm:p-8"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-500 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                aria-label="Fechar detalhes do serviço"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-700 text-white">
                {SelectedIcon && <SelectedIcon className="h-6 w-6" />}
              </div>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.22em] text-brand-500">
                Serviço AB Solutions
              </p>
              <h3 className="mt-3 max-w-2xl text-2xl font-bold text-ink sm:text-3xl">{selectedService.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{selectedService.details}</p>

              <div className="mt-7 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-mist p-5">
                  <h4 className="font-bold text-ink">O que fazemos</h4>
                  <ul className="mt-4 grid gap-3">
                    {selectedService.features.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h4 className="font-bold text-ink">Entrega para o cliente</h4>
                  <ul className="mt-4 grid gap-3">
                    {selectedService.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-primary justify-center">
                  <MessageCircle className="h-4 w-4" />
                  Solicitar orçamento
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="btn-secondary justify-center"
                >
                  Voltar aos serviços
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="section bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <Reveal>
          <div className="relative min-h-[430px] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-mist shadow-soft">
            <img
              src="/assets/network-hero.png"
              alt="Ambiente técnico com infraestrutura de redes e cabeamento"
              className="h-full min-h-[430px] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/70 bg-white/92 p-5 shadow-soft backdrop-blur">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-500">Operação segura</p>
              <p className="mt-2 text-lg font-bold text-ink">Infraestrutura planejada para crescer com o seu negócio.</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionTitle
            align="left"
            eyebrow="Sobre nós"
            title="Conectividade com experiência e confiança."
            text="A AB Solutions Redes é especializada em infraestrutura de TI, redes corporativas, segurança eletrônica e suporte técnico."
          />
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Atendemos empresas e residências com soluções personalizadas, focadas em desempenho, segurança e
            confiabilidade. Cada projeto é conduzido com análise técnica, instalação limpa e acompanhamento próximo.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {differentials.slice(0, 4).map(([Icon, label]) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <Icon className="h-5 w-5 text-brand-500" />
                <span className="font-semibold text-slate-700">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Differentials() {
  return (
    <section className="section bg-mist">
      <Reveal>
        <SectionTitle eyebrow="Diferenciais" title="Estrutura, suporte e execução com padrão profissional." />
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-7xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {differentials.map(([Icon, label], index) => (
          <Reveal key={label} delay={index * 0.04}>
            <div className="flex min-h-24 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-100 hover:shadow-soft">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <Icon className="h-5 w-5" />
              </div>
              <p className="font-bold text-slate-800">{label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projetos" className="section bg-white">
      <Reveal>
        <SectionTitle
          eyebrow="Portfólio"
          title="Projetos Realizados"
          text="Serviços já executados em redes, segurança eletrônica, suporte técnico e automação comercial."
        />
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:px-8">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.05}>
            <button
              type="button"
              onClick={() => setSelected(project)}
              className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-premium"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-flex rounded-full bg-white/95 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-ink">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/55 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-5 shadow-premium sm:p-7"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 hover:bg-mist"
                onClick={() => setSelected(null)}
                aria-label="Fechar modal"
              >
                <X className="h-5 w-5" />
              </button>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-500">{selected.category}</p>
              <h3 className="mt-3 text-2xl font-bold text-ink">{selected.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{selected.description}</p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-mist">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="max-h-[70vh] w-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section bg-mist">
      <Reveal>
        <SectionTitle eyebrow="Depoimentos" title="Confiança construída em cada instalação." />
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-7xl gap-5 px-5 lg:grid-cols-3 lg:px-8">
        {testimonials.map((item, index) => (
          <Reveal key={item.name} delay={index * 0.05}>
            <article className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <Quote className="h-8 w-8 text-brand-500" />
              <p className="mt-5 leading-7 text-slate-600">{item.text}</p>
              <div className="mt-7 border-t border-slate-100 pt-5">
                <strong className="block text-ink">{item.name}</strong>
                <span className="mt-1 block text-sm text-slate-500">{item.role}</span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Coverage() {
  return (
    <section className="section bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <Reveal>
          <SectionTitle
            align="left"
            eyebrow="Área de atendimento"
            title="Atendemos toda a Grande Vitória"
            text="Projetos, suporte e instalações com atendimento local para empresas, condomínios e residências."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {coverage.map((city) => (
              <span key={city} className="rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700">
                {city}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-premium">
            <div className="absolute left-5 top-5 z-10 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-soft backdrop-blur">
              <div className="flex items-center gap-2 text-sm font-bold text-ink">
                <MapPin className="h-4 w-4 text-brand-600" />
                Grande Vitoria - ES
              </div>
              <p className="mt-1 text-xs text-slate-500">Atendimento local e sob demanda</p>
            </div>
            <iframe
              title="Mapa da area de atendimento da AB Solutions Redes na Grande Vitoria"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-40.58%2C-20.55%2C-40.16%2C-20.17&layer=mapnik&marker=-20.3155%2C-40.3128"
              className="h-[460px] w-full border-0 grayscale-[15%] saturate-[0.9]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col gap-3 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold text-ink">Cobertura Grande Vitoria</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">Vila Velha, Vitoria, Serra, Cariacica, Viana e Guarapari.</p>
              </div>
              <a
                href="https://www.openstreetmap.org/?mlat=-20.3155&mlon=-40.3128#map=10/-20.3155/-40.3128"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800"
              >
                Abrir mapa
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contato" className="section bg-brand-700 text-white">
      <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.26em] text-blue-100">Contato</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">Vamos conversar?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-50">
            Solicite um orçamento sem compromisso e descubra a melhor solução para sua empresa ou residência.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-light justify-center">
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="btn-outline-light justify-center">
              <Mail className="h-5 w-5" />
              Enviar e-mail
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <img src="/assets/ab-solutions-logo.png" alt="AB Solutions Redes" className="h-20 w-20 object-contain" loading="lazy" />
          <p className="mt-4 max-w-sm leading-7 text-slate-600">
            Infraestrutura de redes, segurança eletrônica e suporte técnico com atendimento especializado.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-ink">Contato</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <a className="inline-flex items-center gap-2 hover:text-brand-500" href={whatsappLink} target="_blank" rel="noreferrer">
              <Phone className="h-4 w-4" /> WhatsApp: {contact.phone}
            </a>
            <a className="inline-flex items-center gap-2 hover:text-brand-500" href={`mailto:${contact.email}`}>
              <Mail className="h-4 w-4" /> {contact.email}
            </a>
            <span>{contact.site}</span>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-ink">Redes sociais</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <span>Instagram: {contact.instagram}</span>
            <span>Facebook: {contact.facebook}</span>
            <a href="#inicio" className="inline-flex items-center gap-2 font-bold text-brand-500">
              Voltar ao topo <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 px-5 py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} AB Solutions Redes. Todos os direitos reservados.
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-premium transition hover:-translate-y-1 hover:shadow-lg"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Differentials />
        <Projects />
        <Testimonials />
        <Coverage />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
