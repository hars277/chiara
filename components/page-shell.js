export default function PageShell({ eyebrow, title, description, children }) {
  return (
    <section className="section-shell pt-10">
      <div className="night-panel overflow-hidden rounded-[2.5rem] px-6 py-12 text-white shadow-glow md:px-10 md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.28em] text-white/70">{eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/78 md:text-lg">{description}</p>
        </div>
      </div>

      <div className="mt-8">{children}</div>
    </section>
  );
}
