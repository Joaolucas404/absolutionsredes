export function SectionTitle({ eyebrow, title, text, align = 'center' }) {
  return (
    <div className={`mx-auto max-w-3xl ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-brand-500">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-tight text-ink md:text-4xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-8 text-slate-600">{text}</p>}
    </div>
  );
}
