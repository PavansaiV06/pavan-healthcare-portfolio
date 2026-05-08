import { motion } from 'framer-motion'
import { BookOpen, ExternalLink, FileText, Microscope, ShieldPlus } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import TagList from '../components/TagList.jsx'
import portfolio from '../data/portfolio.json'

const ResearchPublications = () => {
  const publication = portfolio.publication
  const researchMetrics = [
    { value: '201', label: 'Stroke patients analyzed' },
    { value: '163', label: 'Drug-related problems identified' },
    { value: '42.2%', label: 'DRPs represented by drug interactions' },
  ]

  return (
    <section id="publications" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Research & publications"
          title="Clinical research publication experience."
          description="Research work adds clinical credibility to the portfolio and supports clinical research coordinator, clinical research associate, and healthcare analytics role alignment."
        />
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="group relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950/65 p-5 shadow-[0_28px_90px_rgba(8,145,178,0.16)] backdrop-blur-2xl sm:p-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(34,211,238,0.17),transparent_30%),radial-gradient(circle_at_88%_12%,rgba(59,130,246,0.14),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_45%)] opacity-80 transition group-hover:opacity-100" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-beige/25 bg-beige/10 text-beige shadow-[0_0_28px_rgba(229,209,172,0.12)]">
                  <BookOpen className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-100">
                  Peer-reviewed research
                </span>
              </div>
              <h3 className="mt-6 font-heading text-3xl font-semibold text-white sm:text-4xl">{publication.title}</h3>
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-beige">
                <FileText className="h-4 w-4" />
                {publication.publication}
              </p>
              <p className="mt-5 max-w-3xl leading-8 text-slate-300">{publication.description}</p>
              <div className="mt-6">
                <TagList items={publication.tags} />
              </div>
              <a
                href={publication.link}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.12)] transition hover:-translate-y-1 hover:border-cyan-200 hover:bg-cyan-300 hover:text-slate-950"
              >
                View publication <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-5 shadow-glass">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100">
                    <Microscope className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-cyan-300/80">Research metrics</p>
                    <p className="text-sm font-semibold text-white">Clinical pharmacy study highlights</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {researchMetrics.map((metric, index) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.45, delay: index * 0.08 }}
                      className="rounded-2xl border border-white/10 bg-slate-950/70 p-4"
                    >
                      <p className="font-heading text-3xl font-semibold text-cyan-100">{metric.value}</p>
                      <p className="mt-1 text-sm leading-5 text-slate-300">{metric.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <div className="flex items-center gap-3">
                  <ShieldPlus className="h-5 w-5 text-beige" />
                  <p className="text-sm font-semibold text-white">Medication safety focus</p>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                  {publication.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-beige" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}

export default ResearchPublications
