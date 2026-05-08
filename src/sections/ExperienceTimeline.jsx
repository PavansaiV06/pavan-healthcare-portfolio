import { useState } from 'react'
import { motion } from 'framer-motion'
import { BriefcaseBusiness, ChevronDown, Layers3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader.jsx'
import TagList from '../components/TagList.jsx'
import TiltCard from '../components/TiltCard.jsx'
import portfolio from '../data/portfolio.json'

const RelatedProjects = ({ projects = [], defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  if (!projects.length) {
    return null
  }

  return (
    <div className="mt-5 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/45">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition hover:bg-cyan-300/[0.06] sm:px-5"
      >
        <span>
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-cyan-300/75">Related projects</span>
          <span className="mt-1 block text-sm font-semibold text-white">{projects.length} role-aligned work examples</span>
        </span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-cyan-200 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          transition={{ duration: 0.28 }}
          className="border-t border-white/10 px-4 pb-4 pt-1 sm:px-5"
        >
          <div className="grid gap-3 pt-3 sm:grid-cols-2">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.035 }}
                className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-cyan-300/30 hover:bg-cyan-300/[0.06]"
              >
                <p className="text-sm font-semibold leading-5 text-white">{project.title}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-1 text-[0.68rem] font-medium text-cyan-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : null}
    </div>
  )
}

const MajorExperienceCard = ({ entry }) => {
  const [openPillar, setOpenPillar] = useState(entry.domainPillars?.[0]?.title)

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.65 }}
      className="relative"
    >
      <TiltCard
        intensity={4}
        className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950/70 p-5 shadow-[0_28px_90px_rgba(8,145,178,0.18)] backdrop-blur-2xl sm:p-7 lg:p-8"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_86%_18%,rgba(59,130,246,0.14),transparent_28%)]" />
        <div className="relative z-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-cyan-300/85">{entry.timeline}</p>
              <h3 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">{entry.role}</h3>
              <p className="mt-2 text-base font-medium text-beige">{entry.organization}</p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">{entry.bullets[0]}</p>
            </div>
            <div className="lg:max-w-sm">
              <TagList items={entry.tags} />
            </div>
          </div>

          <div className="mt-7 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-glass">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
                  <Layers3 className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-cyan-300/75">Combined scope</p>
                  <p className="text-sm font-semibold text-white">One workplace experience</p>
                </div>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                {entry.bullets.slice(1).map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.8)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <TagList items={entry.tools} variant="beige" />
              </div>
              <RelatedProjects projects={entry.relatedProjects} defaultOpen />
              <Link
                to={entry.impactPath}
                className="mt-5 inline-flex items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950"
              >
                View Professional Impact
              </Link>
            </div>

            <div className="space-y-3">
              {entry.domainPillars.map((pillar, index) => {
                const isOpen = openPillar === pillar.title

                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.45, delay: index * 0.04 }}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] shadow-[0_14px_42px_rgba(2,6,23,0.24)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenPillar(isOpen ? '' : pillar.title)}
                      className="group flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition hover:bg-cyan-300/[0.06] sm:px-5"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 font-mono text-xs text-cyan-200">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-semibold text-white sm:text-base">{pillar.title}</span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-cyan-200 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="border-t border-white/10"
                      >
                        <ul className="grid gap-2 px-4 py-4 text-sm leading-6 text-slate-300 sm:grid-cols-2 sm:px-5">
                          {pillar.items.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-beige/80" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : null}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  )
}

const ExperienceTimeline = () => {
  const [majorExperience, ...timelineExperience] = portfolio.experience

  return (
    <section id="timeline" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Experience timeline"
          title="Healthcare analytics, informatics, research, and RCM operating experience."
          description="A vertical timeline connecting role scope, organization context, healthcare focus areas, tools, and practical outputs."
        />
        <MajorExperienceCard entry={majorExperience} />
        <div className="relative space-y-8 before:absolute before:left-5 before:top-2 before:h-full before:w-px before:bg-gradient-to-b before:from-cyan-300/70 before:via-white/10 before:to-transparent md:before:left-1/2">
          {timelineExperience.map((entry, index) => (
            <motion.article
              key={`${entry.role}-${entry.organization}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className={`relative mt-10 grid gap-5 pl-14 md:grid-cols-2 md:pl-0 ${index % 2 === 0 ? '' : 'md:[&>div]:col-start-2'}`}
            >
              <span className="absolute left-0 top-6 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/30 bg-slate-950 text-cyan-200 shadow-glow md:left-[calc(50%-1.25rem)]">
                <BriefcaseBusiness className="h-5 w-5" />
              </span>
              <TiltCard intensity={6} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">{entry.timeline}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{entry.role}</h3>
                    <p className="mt-1 text-sm text-beige">{entry.organization}</p>
                  </div>
                  <TagList items={entry.tags} />
                </div>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>- {bullet}</li>
                  ))}
                </ul>
                <div className="mt-5">
                  <TagList items={entry.tools} variant="beige" />
                </div>
                <RelatedProjects projects={entry.relatedProjects} />
                <Link
                  to={entry.impactPath}
                  className="mt-5 inline-flex items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950"
                >
                  View Professional Impact
                </Link>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperienceTimeline
