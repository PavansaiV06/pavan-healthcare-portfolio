import { motion } from 'framer-motion'

const navItems = [
  { id: 'expertise', label: 'Expertise' },
  { id: 'principles', label: 'Principles' },
  { id: 'timeline', label: 'Experience' },
  { id: 'case-studies', label: 'STAR' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const Navbar = () => {
  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/92 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="/#hero" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-100">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl border border-cyan-300/30 bg-white/5 text-cyan-200 shadow-glow">
            PS
          </span>
          <span className="hidden sm:inline">Pavan Sai</span>
        </a>
        <nav className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300 transition hover:text-cyan-200"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a href="/#contact" className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950">
          Recruiter
        </a>
      </div>
    </motion.header>
  )
}

export default Navbar
