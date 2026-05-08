import { motion } from 'framer-motion'
import { ArrowRight, Bot, CheckCircle2, ClipboardCheck, FileText, Gauge, ShieldCheck, TrendingUp, UserCheck } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import TiltCard from '../components/TiltCard.jsx'

const modules = [
  { title: 'AI SOAP Documentation', icon: FileText },
  { title: 'Claims Readiness Engine', icon: ClipboardCheck },
  { title: 'Prior Authorization Support', icon: Gauge },
  { title: 'Compliance & Integration Monitoring', icon: ShieldCheck },
  { title: 'Revenue Cycle Analytics', icon: TrendingUp },
  { title: 'Human Validation Workflow', icon: UserCheck },
]

const workflow = ['Clinical documentation', 'Coding readiness', 'Prior authorization checks', 'Claims readiness', 'Human validation']

const CareFlowShowcase = () => {
  return (
    <section id="careflow-ai" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Featured concept"
          title="CareFlow AI Concept Showcase"
          description="AI-assisted clinical documentation, claims readiness, and healthcare workflow intelligence concept."
        />

        <TiltCard
          as={motion.article}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.6 }}
          className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/72 shadow-glass backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_82%_12%,rgba(16,185,129,0.12),transparent_30%)]" />
          <div className="relative grid gap-0 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="relative min-h-72 overflow-hidden border-b border-white/10 bg-slate-950/85 lg:border-b-0 lg:border-r">
              <img
                src="/projects/supply-chain-dashboard.png"
                alt="CareFlow AI healthcare workflow concept preview"
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/10" />
              <div className="absolute left-5 top-5 rounded-2xl border border-cyan-300/20 bg-slate-950/75 p-3 text-cyan-100 shadow-glow backdrop-blur-xl">
                <Bot className="h-6 w-6" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-[1.4rem] border border-white/10 bg-slate-950/78 p-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.16em] text-beige">Healthcare AI workflow concept</p>
                <p className="mt-3 text-sm leading-6 text-slate-200">Screenshot preview with clinical operations, claims readiness, and workflow intelligence framing.</p>
              </div>
            </div>

            <div className="relative p-5 sm:p-6 lg:p-7">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100">
                  AI workflow concept
                </span>
                <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-100">
                  Human validated
                </span>
              </div>

              <h3 className="font-heading text-3xl font-semibold leading-tight text-white">CareFlow AI Concept Showcase</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                A healthcare AI workflow concept showing how clinical documentation, SOAP note support, coding readiness, prior authorization checks, claims readiness, compliance monitoring, and human validation can work together inside a healthcare operations environment.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {modules.map(({ title, icon: Icon }, index) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-cyan-300/30 hover:bg-cyan-300/[0.06]"
                  >
                    <Icon className="mb-3 h-5 w-5 text-cyan-200" />
                    <p className="text-sm font-semibold leading-5 text-white">{title}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/55 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Workflow summary</p>
                <div className="flex flex-wrap gap-2">
                  {workflow.map((step) => (
                    <span key={step} className="inline-flex items-center gap-2 rounded-full border border-beige/20 bg-beige/10 px-3 py-1 text-xs font-medium text-beige">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {step}
                    </span>
                  ))}
                </div>
              </div>

              <a href="#ai-systems" className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950">
                View Case Study <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  )
}

export default CareFlowShowcase
