const SectionWrapper = ({ id, eyebrow, title, description, children }) => {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-2xl">
          {eyebrow && <p className="mb-3 text-sm uppercase tracking-[0.28em] text-cyan-300/80">{eyebrow}</p>}
          <h2 className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">{title}</h2>
          {description && <p className="mt-4 max-w-2xl text-slate-300">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

export default SectionWrapper
