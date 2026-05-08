import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { BarChart3, ChevronDown, ClipboardCheck, FileSearch, Network, ShieldCheck } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import TiltCard from '../components/TiltCard.jsx'
import portfolio from '../data/portfolio.json'

const studyMeta = [
  ['AI governance', 'Human validation', ShieldCheck],
  ['Claims ops', 'Workflow visibility', ClipboardCheck],
  ['RCM coding', 'Submission readiness', FileSearch],
  ['Payer analytics', 'Authorization clarity', BarChart3],
  ['Operations BI', 'Forecasting support', BarChart3],
  ['Clinical research', 'Data coordination', ClipboardCheck],
  ['Denials recovery', 'Root cause review', FileSearch],
  ['Authorization', 'Reimbursement readiness', ShieldCheck],
  ['Patient finance', 'Communication workflow', ClipboardCheck],
  ['Interoperability', 'Data standardization', Network],
  ['Pharmacy RCM', 'Denial analytics', BarChart3],
]

const STARCaseStudies = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="case-studies" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="STAR case studies"
          title="Executive healthcare workflow stories with measurable operating signals."
          description="Expandable case studies help recruiters scan the business problem first, then open the STAR detail when they want the deeper workflow story."
        />
        <div className="grid gap-5 xl:grid-cols-2">
          {portfolio.caseStudies.map((caseStudy, index) => {
            const [category, metric, Icon] = studyMeta[index] ?? ['Healthcare ops', 'Workflow improvement', ClipboardCheck]
            const isOpen = openIndex === index

            return (
              <TiltCard
                as={motion.article}
                key={caseStudy.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.5, delay: index * 0.03 }}
                intensity={6}
                className="overflow-hidden rounded-[1.55rem] border border-white/10 bg-slate-950/72 shadow-glass backdrop-blur-xl sm:rounded-[2rem]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="group w-full p-5 text-left sm:p-6"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <span className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-2.5 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.08)] sm:p-3">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100">
                          {category}
                        </span>
                        <span className="rounded-full border border-beige/20 bg-beige/10 px-3 py-1 text-xs font-semibold text-beige">
                          {metric}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold leading-tight text-white sm:text-2xl">{caseStudy.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{caseStudy.task}</p>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-full border border-white/10 bg-white/[0.06] p-2 text-slate-300 transition group-hover:border-cyan-300/30 group-hover:text-cyan-100"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/10 p-5 pt-4 sm:p-6 sm:pt-5">
                        <div className="grid gap-4 md:grid-cols-2">
                          {['situation', 'task', 'action', 'result'].map((field) => (
                            <div key={field} className="rounded-3xl border border-white/10 bg-white/[0.045] p-4">
                              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-beige">{field}</p>
                              <p className="mt-2 text-sm leading-6 text-slate-300">{caseStudy[field]}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 rounded-3xl border border-cyan-300/15 bg-cyan-300/[0.06] p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100">Recruiter takeaway</p>
                          <p className="mt-2 text-sm leading-6 text-slate-300">
                            Demonstrates healthcare workflow analysis, cross-functional operating judgment, data validation discipline, and enterprise systems thinking.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default STARCaseStudies
