import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, BarChart3, Building2, CheckCircle2, FileText, Layers3, ShieldCheck, Workflow } from 'lucide-react'
import TagList from '../components/TagList.jsx'
import impactData from '../data/experienceImpact.json'

const navSections = [
  ['summary', 'Summary'],
  ['workflows', 'Workflows'],
  ['departments', 'Departments'],
  ['technology', 'Technology'],
  ['payer', 'Payer / Claims'],
  ['ai', 'AI Documentation'],
  ['analytics', 'Analytics'],
  ['reimbursement', 'Reimbursement'],
  ['screenshots', 'Screenshots'],
  ['impact', 'Impact'],
]

const SectionCard = ({ id, title, icon: Icon, children }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5 }}
    className="scroll-mt-28 rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 shadow-glass backdrop-blur-xl sm:p-6"
  >
    <div className="mb-5 flex items-center gap-3">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100">
        <Icon className="h-5 w-5" />
      </span>
      <h2 className="font-heading text-2xl font-semibold text-white">{title}</h2>
    </div>
    {children}
  </motion.section>
)

const ItemGrid = ({ items, variant = 'default' }) => (
  <div className="grid gap-3 sm:grid-cols-2">
    {items.map((item) => (
      <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-slate-950/55 p-4 text-sm leading-6 text-slate-300">
        <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${variant === 'beige' ? 'text-beige' : 'text-cyan-200'}`} />
        <span>{item}</span>
      </div>
    ))}
  </div>
)

const ExperienceImpactPage = () => {
  const { slug } = useParams()
  const experience = impactData.find((item) => item.slug === slug)

  if (!experience) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="relative mx-auto max-w-7xl px-6 pb-24 pt-8 sm:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_38%)]" />

      <Link
        to="/#timeline"
        className="sticky top-24 z-30 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-slate-950/85 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-glass backdrop-blur-xl transition hover:bg-cyan-300 hover:text-slate-950"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to timeline
      </Link>

      <div className="relative z-10 mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-32 rounded-[2rem] border border-white/10 bg-slate-950/72 p-5 shadow-glass backdrop-blur-xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/75">Page sections</p>
            <nav className="mt-4 space-y-2">
              {navSections.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="block rounded-2xl px-3 py-2 text-sm text-slate-300 transition hover:bg-cyan-300/10 hover:text-cyan-100">
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="space-y-8">
          <motion.section
            id="summary"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="scroll-mt-28 overflow-hidden rounded-[2.2rem] border border-cyan-300/20 bg-slate-950/70 p-6 shadow-[0_28px_90px_rgba(8,145,178,0.18)] backdrop-blur-2xl sm:p-8"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-cyan-300/85">{experience.timeline}</p>
                <h1 className="mt-3 font-heading text-3xl font-semibold leading-tight text-white sm:text-5xl">{experience.company}</h1>
                <p className="mt-3 text-lg font-medium text-beige">{experience.role}</p>
                <p className="mt-5 max-w-3xl leading-8 text-slate-300">{experience.positioning}</p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                <Building2 className="h-4 w-4" />
                Professional impact
              </span>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {experience.metrics.map((metric, index) => (
                <motion.div
                  key={`${metric.value}-${metric.label}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.045] p-4"
                >
                  <p className="font-heading text-xl font-semibold text-cyan-100">{metric.value}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <SectionCard id="workflows" title="Workflows Handled" icon={Workflow}>
            <ItemGrid items={experience.workflowsHandled} />
          </SectionCard>

          <SectionCard id="departments" title="Departments Supported" icon={Layers3}>
            <TagList items={experience.departmentsSupported} />
          </SectionCard>

          <SectionCard id="technology" title="Technologies Used" icon={ShieldCheck}>
            <TagList items={experience.technologiesUsed} variant="beige" />
          </SectionCard>

          <SectionCard id="payer" title="Payer / Claims Workflows" icon={FileText}>
            <ItemGrid items={experience.payerClaimsWorkflows} />
          </SectionCard>

          <SectionCard id="ai" title="AI Documentation Usage" icon={ShieldCheck}>
            <ItemGrid items={experience.aiDocumentationUsage} variant="beige" />
          </SectionCard>

          <SectionCard id="analytics" title="Analytics & Reporting" icon={BarChart3}>
            <ItemGrid items={experience.analyticsReporting} />
          </SectionCard>

          <SectionCard id="reimbursement" title="Denials / Reimbursement Examples" icon={FileText}>
            <ItemGrid items={experience.denialsReimbursementExamples} variant="beige" />
          </SectionCard>

          <SectionCard id="screenshots" title="Dashboards / Screenshots" icon={Layers3}>
            <div className="grid gap-4 md:grid-cols-2">
              {experience.screenshots.map((image) => (
                <div key={image} className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70">
                  <img src={image} alt={`${experience.company} dashboard preview`} className="h-60 w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="impact" title="Business Impact" icon={CheckCircle2}>
            <div className="grid gap-3 sm:grid-cols-2">
              {experience.businessImpact.map((impact) => (
                <div key={impact} className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.055] p-4 text-sm font-semibold text-cyan-50">
                  {impact}
                </div>
              ))}
            </div>
            <Link to="/#contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
              Contact Me <ArrowRight className="h-4 w-4" />
            </Link>
          </SectionCard>
        </div>
      </div>
    </main>
  )
}

export default ExperienceImpactPage
