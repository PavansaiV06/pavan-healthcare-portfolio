import { motion } from 'framer-motion'
import { Award, BrainCircuit, FileText, Microscope, Presentation, ShieldPlus } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import TagList from '../components/TagList.jsx'
import TiltCard from '../components/TiltCard.jsx'
import portfolio from '../data/portfolio.json'

const icons = [BrainCircuit, ShieldPlus, Microscope, Presentation, FileText, Award]

const AcademicConferencesTraining = () => {
  return (
    <section id="academic-training" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Academic conferences & clinical training"
          title="Selected clinical, research, pharmacovigilance, and healthcare innovation participation."
          description="A compact view of high-signal academic and clinical training participation, curated for recruiter scanning without turning the portfolio into a certificate gallery."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {portfolio.academicTraining.map((item, index) => {
            const Icon = icons[index % icons.length]

            return (
              <TiltCard
                as={motion.article}
                key={item.title}
                intensity={5}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/60 shadow-glass backdrop-blur-xl transition hover:border-cyan-300/35"
              >
                <div className="relative h-36 overflow-hidden border-b border-white/10 bg-slate-950/75">
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt={`${item.title} certificate or conference preview`}
                      className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.05]"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(34,211,238,0.22),transparent_34%),linear-gradient(135deg,rgba(15,23,42,0.38),rgba(8,47,73,0.4),rgba(2,6,23,0.92))]" />
                  <div className="absolute inset-0 p-5">
                    <div className="flex h-full flex-col justify-between">
                      <span className="w-fit rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cyan-100">
                        Curated participation
                      </span>
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.16)]">
                        <Icon className="h-6 w-6" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative p-5 sm:p-6">
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_46%)] opacity-70 transition group-hover:opacity-100" />
                  <div className="relative z-10">
                    <h3 className="font-heading text-xl font-semibold leading-snug text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
                    <div className="mt-5">
                      <TagList items={item.tags} />
                    </div>
                  </div>
                </div>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AcademicConferencesTraining
