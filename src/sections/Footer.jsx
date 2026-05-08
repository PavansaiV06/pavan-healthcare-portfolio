const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-8 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">Copyright 2026 Pavan Sai. Healthcare Systems & Data Intelligence portfolio.</p>
        <div className="flex flex-wrap gap-4 text-sm text-slate-300">
          <a href="#hero" className="transition hover:text-cyan-200">Home</a>
          <a href="#projects" className="transition hover:text-cyan-200">Projects</a>
          <a href="#publications" className="transition hover:text-cyan-200">Research</a>
          <a href="#contact" className="transition hover:text-cyan-200">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
