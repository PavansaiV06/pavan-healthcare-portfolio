import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ExternalLink,
  GalleryHorizontal,
  SearchCheck,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import TagList from '../components/TagList.jsx'
import portfolio from '../data/portfolio.json'

const executiveSummary = [
  '200 medical supply records analyzed',
  'Revenue leakage identification',
  'Claim denial analysis',
  'Reimbursement gap tracking',
  'Supply utilization review',
  'Workflow optimization opportunities',
]

const metrics = [
  { value: 1.61, prefix: '$', suffix: 'M', label: 'Preventable Revenue Loss', detail: 'Potential leakage identified across preventable revenue exposure.' },
  { value: 47, suffix: '%', label: 'Denial Rate', detail: 'Denial activity requiring root-cause and payer pattern review.' },
  { value: 850, prefix: '$', suffix: 'K', label: 'Reimbursement Gap', detail: 'Gap signal across expected reimbursement and recoverable exposure.' },
  { value: 756, prefix: '$', suffix: 'K', label: 'Unbilled Supplies', detail: 'Supply usage requiring charge capture and billing visibility.' },
  { value: 68.6, suffix: '%', label: 'Recovery Rate', detail: 'Recovery performance indicator for revenue cycle monitoring.' },
  { value: 100, suffix: '%', label: 'High-Risk Item Denials', detail: 'High-risk supply items requiring focused documentation review.' },
]

const workflowSteps = [
  'Supply Usage',
  'Clinical Documentation',
  'Charge Capture',
  'CPT/HCPCS Validation',
  'Claim Submission',
  'Payer Review',
  'Denial / Payment',
  'Reconciliation',
]

const rootCauses = [
  'Missing documentation',
  'Coding inconsistencies',
  'Unbilled supplies',
  'Authorization gaps',
  'Delayed charge capture',
  'Denial trend patterns',
]

const gallery = [
  { title: 'Claims Workflow Tracking System', image: '/projects/claims-tracker.png' },
  { title: 'Quality of Life Analytics Dashboard', image: '/projects/qol-dashboard.png' },
  { title: 'Supply Chain & RCM Dashboard', image: '/projects/supply-chain-dashboard.png' },
]

const stack = ['SQL', 'Power BI', 'Tableau', 'Python', 'Healthcare Analytics', 'RCM', 'ICD-10', 'CPT', 'Claims Analytics', 'Data Visualization']

const impactStatements = [
  'Improved visibility into reimbursement leakage',
  'Identified operational inefficiencies',
  'Supported denial reduction opportunities',
  'Strengthened supply-to-claim tracking',
  'Improved financial reporting insights',
]

const AnimatedCaseMetric = ({ metric, index }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => {
    const decimals = Number.isInteger(metric.value) ? 0 : 1
    return `${metric.prefix || ''}${latest.toFixed(decimals)}${metric.suffix || ''}`
  })

  useEffect(() => {
    if (!inView) return undefined
    const controls = animate(count, metric.value, {
      duration: 1.25,
      delay: index * 0.06,
      ease: 'easeOut',
    })
    return controls.stop
  }, [count, inView, index, metric.value])

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      whileHover={{ y: -7 }}
      className="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 shadow-glass backdrop-blur-xl transition hover:border-cyan-300/35"
    >
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
      <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-cyan-300/0 blur-3xl transition group-hover:bg-cyan-300/10" />
      <BarChart3 className="mb-4 h-6 w-6 text-cyan-200" />
      <motion.p className="font-heading text-3xl font-semibold text-white sm:text-4xl">{rounded}</motion.p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-beige">{metric.label}</p>
      <p className="mt-3 text-sm leading-6 text-slate-300">{metric.detail}</p>
    </motion.article>
  )
}

const HealthcareAIThoughts = () => {
  const system = portfolio.aiSystem
  const [activeImage, setActiveImage] = useState(null)

  return (
    <section id="ai-systems" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="AI systems & workflow intelligence"
          title="Healthcare Supply Chain & RCM Project Assistant case study."
          description="A premium healthcare analytics case study connecting supply utilization, reimbursement leakage, denial review, and AI-assisted workflow intelligence with human validation."
        />

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_36%),radial-gradient(circle_at_bottom_right,_rgba(216,195,165,0.13),_transparent_30%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="rounded-[2rem] border border-cyan-300/20 bg-slate-950/70 p-6">
              <Bot className="h-10 w-10 text-cyan-200" />
              <div className="mt-8 space-y-3">
                {['Claims workflow triage', 'Denial reason analysis', 'Operational prompt library', 'Human review checkpoint'].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <TagList items={system.tags} />
              <h3 className="mt-5 font-heading text-3xl font-semibold text-white">{system.title}</h3>
              <p className="mt-4 leading-8 text-slate-300">{system.description}</p>
              <a href={system.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
                Open AI workflow assistant <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.article>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="rounded-[2rem] border border-cyan-300/15 bg-slate-950/60 p-6 shadow-glass backdrop-blur-xl"
          >
            <SearchCheck className="h-8 w-8 text-cyan-200" />
            <h3 className="mt-5 font-heading text-2xl font-semibold text-white">Executive Summary</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">Supply-to-claim analytics case study focused on identifying financial leakage, operational gaps, denial drivers, and workflow optimization opportunities in healthcare supply reimbursement.</p>
          </motion.article>
          <div className="grid gap-3 sm:grid-cols-2">
            {executiveSummary.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 text-sm font-medium text-slate-200 shadow-glass backdrop-blur-xl"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {metrics.map((metric, index) => (
            <AnimatedCaseMetric key={metric.label} metric={metric} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-10 rounded-[2rem] border border-white/10 bg-slate-950/58 p-5 shadow-glass backdrop-blur-xl sm:p-6"
        >
          <div className="flex items-center gap-3">
            <Workflow className="h-7 w-7 text-cyan-200" />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/80">Workflow visualization</p>
              <h3 className="font-heading text-2xl font-semibold text-white">Healthcare RCM supply-to-claim flow</h3>
            </div>
          </div>
          <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
            {workflowSteps.map((step, index) => (
              <div key={step} className="flex min-w-[180px] items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="min-h-24 flex-1 rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.055] p-4 text-sm font-semibold text-cyan-50"
                >
                  <span className="font-mono text-[0.68rem] text-cyan-300/80">{String(index + 1).padStart(2, '0')}</span>
                  <p className="mt-2 leading-5">{step}</p>
                </motion.div>
                {index < workflowSteps.length - 1 ? <ArrowRight className="h-5 w-5 shrink-0 text-beige/80" /> : null}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rootCauses.map((cause, index) => (
            <motion.article
              key={cause}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              whileHover={{ y: -5 }}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 shadow-glass backdrop-blur-xl transition hover:border-cyan-300/35"
            >
              <AlertTriangle className="mb-4 h-6 w-6 text-beige" />
              <h3 className="font-heading text-xl font-semibold text-white">{cause}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">Operational signal reviewed for reimbursement leakage, denial prevention, and supply-to-claim workflow readiness.</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10">
          <div className="mb-5 flex items-center gap-3">
            <GalleryHorizontal className="h-7 w-7 text-cyan-200" />
            <h3 className="font-heading text-2xl font-semibold text-white">Dashboard Gallery</h3>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {gallery.map((item, index) => (
              <motion.button
                type="button"
                key={item.title}
                onClick={() => setActiveImage(item)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/70 text-left shadow-glass backdrop-blur-xl transition hover:border-cyan-300/35"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={item.image} alt={`${item.title} preview`} className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.06]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                </div>
                <p className="p-4 text-sm font-semibold text-white">{item.title}</p>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-glass backdrop-blur-xl">
            <ShieldCheck className="h-8 w-8 text-cyan-200" />
            <h3 className="mt-5 font-heading text-2xl font-semibold text-white">Technical Stack</h3>
            <div className="mt-5">
              <TagList items={stack} variant="beige" />
            </div>
          </div>
          <div className="rounded-[2rem] border border-cyan-300/15 bg-slate-950/60 p-6 shadow-glass backdrop-blur-xl">
            <h3 className="font-heading text-2xl font-semibold text-white">Business Impact</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {impactStatements.map((impact) => (
                <div key={impact} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-sm leading-6 text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200" />
                  <span>{impact}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-10 rounded-[2rem] border border-cyan-300/20 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_35%),rgba(15,23,42,0.72)] p-6 text-center shadow-glass backdrop-blur-xl sm:p-8"
        >
          <h3 className="font-heading text-2xl font-semibold text-white sm:text-3xl">Interested in healthcare analytics, RCM optimization, or AI-enabled healthcare workflows?</h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="#top" className="rounded-full border border-cyan-300/30 bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">View Portfolio</a>
            <a href="https://www.linkedin.com/in/seshasaipavan/" target="_blank" rel="noreferrer" className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300 hover:text-slate-950">Connect on LinkedIn</a>
            <a href="#contact" className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-beige/40 hover:text-beige">Contact Me</a>
          </div>
        </motion.div>
      </div>

      {activeImage ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xl" role="dialog" aria-modal="true">
          <button type="button" onClick={() => setActiveImage(null)} className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-cyan-300 hover:text-slate-950">
            <X className="h-5 w-5" />
          </button>
          <div className="max-h-[86vh] max-w-5xl overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950 shadow-glass">
            <img src={activeImage.image} alt={`${activeImage.title} enlarged preview`} className="max-h-[76vh] w-full object-contain" />
            <p className="border-t border-white/10 p-4 text-sm font-semibold text-white">{activeImage.title}</p>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default HealthcareAIThoughts
