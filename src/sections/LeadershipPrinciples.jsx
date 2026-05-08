import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import portfolio from '../data/portfolio.json'

const LeadershipPrinciples = () => {
  return (
    <section id="principles" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Leadership & operating principles"
          title="Enterprise operating behaviors translated into healthcare examples."
          description="These principles frame how Pavan approaches healthcare systems work: practical execution, clean data, cross-functional communication, compliance awareness, and human-reviewed AI support."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {portfolio.principles.map((principle, index) => (
            <motion.article
              key={principle.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.025 }}
              whileHover={{ y: -5 }}
              className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5 shadow-glass backdrop-blur-xl"
            >
              <CheckCircle2 className="mb-4 h-5 w-5 text-beige" />
              <h3 className="text-lg font-semibold text-white">{principle.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{principle.example}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LeadershipPrinciples
