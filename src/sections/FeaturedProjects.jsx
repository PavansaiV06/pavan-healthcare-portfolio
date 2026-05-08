import { motion } from 'framer-motion'
import { Activity, ArrowUpRight, Code2, ExternalLink, Layers3, ScanLine } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import TagList from '../components/TagList.jsx'
import TiltCard from '../components/TiltCard.jsx'
import portfolio from '../data/portfolio.json'

const FeaturedProjects = () => {
  return (
    <section id="projects" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Featured projects"
          title="Enterprise healthcare systems, analytics products, and workflow intelligence platforms."
          description="A premium project showcase designed for quick recruiter scanning: domain, impact, role alignment, technology stack, and live project access."
        />
        <div className="grid gap-7 xl:grid-cols-2">
          {portfolio.projects.map((project, index) => (
              <TiltCard
                as={motion.article}
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: index * 0.04 }}
                className="group overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/72 shadow-glass backdrop-blur-xl sm:rounded-[2.1rem]"
              >
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-300/10 blur-3xl" />
                </div>
                <div className="relative grid gap-0 md:grid-cols-[0.88fr_1.12fr]">
                  <div className="relative min-h-56 overflow-hidden border-b border-white/10 bg-slate-950/85 sm:min-h-72 md:border-b-0 md:border-r">
                    {project.image ? (
                      <>
                        <motion.div
                          className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(216,195,165,0.045)_1px,transparent_1px)] bg-[size:28px_28px]"
                          animate={{ backgroundPosition: ['0px 0px', '28px 28px'] }}
                          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                        />
                        <motion.img
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
                          initial={{ scale: 1.02 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          onError={(event) => {
                            event.currentTarget.style.display = 'none'
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/10" />
                        <div className="absolute inset-4 rounded-[1.35rem] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] sm:inset-5 sm:rounded-[1.7rem]" />
                      </>
                    ) : (
                      <>
                        <motion.div
                          className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(216,195,165,0.075)_1px,transparent_1px)] bg-[size:28px_28px]"
                          animate={{ backgroundPosition: ['0px 0px', '28px 28px'] }}
                          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                        />
                        <div className="absolute inset-4 rounded-[1.35rem] border border-white/10 bg-white/[0.045] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:inset-5 sm:rounded-[1.7rem]" />
                      </>
                    )}
                    <div className="absolute left-5 top-5 rounded-2xl border border-cyan-300/20 bg-slate-950/75 p-3 text-cyan-100 shadow-glow backdrop-blur-xl sm:left-6 sm:top-6">
                      <Layers3 className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 rounded-[1.2rem] border border-white/10 bg-slate-950/78 p-4 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-6 sm:rounded-[1.4rem]">
                      <p className="text-xs uppercase tracking-[0.16em] text-beige">{project.category}</p>
                      {project.image ? (
                        <p className="mt-3 text-sm leading-6 text-slate-200">Screenshot preview with hover zoom and glass overlay.</p>
                      ) : (
                        <div className="mt-4 space-y-3">
                          {[74, 86, 67].map((width, barIndex) => (
                            <div key={width} className="h-2 overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-beige"
                                initial={{ width: '12%' }}
                                whileInView={{ width: `${width + (index % 3) * 3}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.9, delay: 0.1 + barIndex * 0.08 }}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <motion.div
                      className="absolute right-5 top-14 rounded-full border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-100 sm:right-6 sm:top-16 sm:p-4"
                      animate={{ y: [0, -7, 0] }}
                      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Activity className="h-5 w-5" />
                    </motion.div>
                  </div>
                  <div className="relative space-y-4 p-5 sm:space-y-5 sm:p-6 lg:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                        <ScanLine className="h-4 w-4" /> Role focus
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[1.35rem] font-semibold leading-tight text-white sm:text-2xl lg:text-3xl">{project.title}</h3>
                      <p className="mt-3 text-sm font-medium text-beige">{project.tags.slice(0, 2).join(' | ')}</p>
                      <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{project.description}</p>
                    </div>
                    <div>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Healthcare domain</p>
                      <TagList items={project.tags} />
                    </div>
                    <div>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Technology stack</p>
                      <TagList items={project.tech} variant="beige" />
                    </div>
                    <motion.div
                      initial={{ opacity: 0.82, y: 4 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="flex flex-wrap gap-3 pt-1"
                    >
                      {project.live && project.live !== '#' && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.08)] transition hover:bg-cyan-300 hover:text-slate-950">
                          Live Demo <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      {project.github && project.github !== '#' && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-beige/40 hover:text-beige">
                          GitHub <Code2 className="h-4 w-4" />
                        </a>
                      )}
                      <span className="ml-auto hidden items-center gap-2 text-sm font-semibold text-cyan-100 opacity-0 transition duration-300 group-hover:opacity-100 md:inline-flex">
                        Review system <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </motion.div>
                  </div>
                </div>
              </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects
