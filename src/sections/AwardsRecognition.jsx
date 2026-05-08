import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import portfolio from '../data/portfolio.json'

const AwardsRecognition = () => {
  const award = portfolio.award

  return (
    <section id="awards" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Awards & recognition"
          title="Recognition connected to clinical research operations."
          description="Awards and site-level recognition are framed around contribution, coordination, and operational excellence."
        />
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl"
        >
          <Award className="h-10 w-10 text-beige" />
          <p className="mt-5 text-sm uppercase tracking-[0.24em] text-cyan-300/80">{award.organization}</p>
          <h3 className="mt-2 text-3xl font-semibold text-white">{award.title}</h3>
          <p className="mt-4 max-w-4xl leading-8 text-slate-300">{award.description}</p>
        </motion.article>
      </div>
    </section>
  )
}

export default AwardsRecognition
