import { motion } from 'framer-motion'
import { Activity, BarChart3, BrainCircuit, FileStack, Network, ShieldCheck } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import portfolio from '../data/portfolio.json'

const icons = [Activity, BarChart3, FileStack, ShieldCheck, BrainCircuit, Network]

const HealthcareExpertise = () => {
  return (
    <section id="expertise" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Healthcare expertise"
          title="Core domains for healthcare systems and data intelligence."
          description="The portfolio is organized around the role families recruiters are likely to screen for: analytics, informatics, RCM, clinical research, health IT, and AI-assisted workflow support."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {portfolio.expertise.map((item, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.04 }}
                whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.12),_transparent_30%)]" />
                <div className="relative">
                  <Icon className="mb-5 h-7 w-7 text-cyan-200" />
                  <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HealthcareExpertise
