import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { contact, navItems } from '../data/siteData';

const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  'Olá, gostaria de solicitar um orçamento com a AB Solutions Redes.',
)}`;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? 'border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl' : 'border-transparent bg-white/85 backdrop-blur-xl'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3" aria-label="AB Solutions Redes">
          <img src="/assets/ab-solutions-logo.png" alt="AB Solutions Redes" className="h-12 w-12 object-contain" />
          <span className="hidden text-sm font-bold leading-tight tracking-wide text-brand-700 sm:block">
            AB SOLUTIONS
            <span className="block text-xs font-semibold tracking-[0.22em] text-brand-500">REDES</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Menu principal">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-sm font-semibold text-slate-700 transition hover:text-brand-500">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-brand-100 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-50"
          >
            <Phone className="h-4 w-4" />
            {contact.phone}
          </a>
          <a href="#contato" className="btn-primary">
            Solicitar Orçamento
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-brand-700 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-soft lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Menu mobile">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={close}
                className="rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-700"
              >
                {label}
              </a>
            ))}
            <a href="#contato" onClick={close} className="btn-primary mt-2 justify-center">
              Solicitar Orçamento
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export { whatsappLink };
