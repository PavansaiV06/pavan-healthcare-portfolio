import { motion } from 'framer-motion'
import { Lightbulb } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import portfolio from '../data/portfolio.json'

const GraduateProjects = () => {
  return (
    <section id="graduate-projects" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Graduate research & innovation projects"
          title="Innovation-oriented healthcare informatics and analytics work."
          description="Project themes span healthcare technology, clinical safety, informatics, public health, and analytics."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {portfolio.graduateProjects.map((project, index) => (
            <motion.article
              key={project}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
              whileHover={{ y: -5 }}
              className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl"
            >
              <Lightbulb className="mb-5 h-6 w-6 text-cyan-200" />
              <h3 className="text-xl font-semibold text-white">{project}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">Innovation project connecting healthcare systems thinking, research analysis, and practical data interpretation.</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GraduateProjects
