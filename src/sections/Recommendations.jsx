import { motion } from 'framer-motion'
import { MessageSquareQuote } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import portfolio from '../data/portfolio.json'

const Recommendations = () => {
  return (
    <section id="recommendations" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Recommendations & acknowledgments"
          title="Placeholder acknowledgment cards for future stakeholder proof."
          description="These cards create space for recruiter-visible proof points without inventing quotes or names."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {portfolio.recommendations.map((item, index) => (
            <motion.article
              key={item}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl"
            >
              <MessageSquareQuote className="mb-5 h-6 w-6 text-beige" />
              <h3 className="text-xl font-semibold text-white">{item}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">Reserved for verified stakeholder feedback, LinkedIn recommendations, or leadership acknowledgment.</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Recommendations
