import { motion } from 'framer-motion'
import { Activity, BarChart3, BrainCircuit, ClipboardCheck, Hospital } from 'lucide-react'
import MetricCounter from '../components/MetricCounter.jsx'

const metrics = [
  {
    value: '10+',
    label: 'Healthcare Workflow Systems',
    detail: 'Claims, prior auth, documentation, EHR & RCM workflows',
    icon: ClipboardCheck,
  },
  {
    value: '15+',
    label: 'Analytics & Research Projects',
    detail: 'BI dashboards, clinical research, operations analytics',
    icon: BarChart3,
  },
  {
    value: 'Multi-Dept',
    label: 'Clinical Operations Experience',
    detail: 'Provider, payer, pharmacy, research & revenue cycle',
    icon: Hospital,
  },
  {
    value: 'AI-Assisted',
    label: 'Healthcare Workflow Projects',
    detail: 'AI scribe, prompt engineering, analytics & human validation',
    icon: BrainCircuit,
  },
  {
    value: 'Clinical + RCM',
    label: 'Operations',
    detail: 'End-to-end revenue cycle intelligence & optimization',
    icon: Activity,
  },
]

const ImpactMetrics = () => {
  return (
    <section id="impact" className="relative z-20 scroll-mt-24 py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/78 p-5 shadow-glass backdrop-blur-xl sm:p-7 lg:p-8"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.13),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(216,195,165,0.10),_transparent_28%)]" />
          <div className="relative">
            <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300/80">Recruiter scan layer</p>
                <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Impact Metrics</h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-slate-400">
                Clean operational signals separated from the hero for faster review and better visual hierarchy.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {metrics.map((metric, index) => {
                const Icon = metric.icon
                return (
                  <MetricCounter key={metric.label} {...metric} delay={index * 0.05}>
                    <Icon className="h-5 w-5 text-cyan-200" />
                  </MetricCounter>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ImpactMetrics
