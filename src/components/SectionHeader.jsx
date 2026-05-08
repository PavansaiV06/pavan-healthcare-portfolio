const SectionHeader = ({ eyebrow, title, description }) => {
  return (
    <div className="mb-10 space-y-3">
      <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">{eyebrow}</p>
      <h2 className="max-w-4xl text-3xl font-semibold text-slate-100 sm:text-4xl">{title}</h2>
      {description && <p className="max-w-3xl text-slate-300">{description}</p>}
    </div>
  )
}

export default SectionHeader
