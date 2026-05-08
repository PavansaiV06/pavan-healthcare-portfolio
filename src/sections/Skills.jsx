import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import portfolio from '../data/portfolio.json'

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Skills"
          title="Healthcare systems, analytics, RCM, informatics, research, and AI workflow skills."
          description="A dense skills grid designed for quick recruiter matching across target healthcare analyst and operations roles."
        />
        <div className="flex flex-wrap gap-3">
          {portfolio.skills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.012 }}
              whileHover={{ y: -3 }}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur-xl transition hover:border-cyan-300/35 hover:text-cyan-100"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
