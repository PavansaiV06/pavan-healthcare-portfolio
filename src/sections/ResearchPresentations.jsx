import { useState } from 'react'
import { motion } from 'framer-motion'
import { Presentation } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import TagList from '../components/TagList.jsx'
import portfolio from '../data/portfolio.json'

const ResearchPresentations = () => {
  const [openTitle, setOpenTitle] = useState(portfolio.presentations[0].title)

  return (
    <section id="presentations" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Research presentations & conference work"
          title="Presentation-ready research and healthcare innovation topics."
          description="Expandable presentation cards show clinical research, pharmacy quality, and healthcare technology communication experience."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {portfolio.presentations.map((item, index) => {
            const isOpen = openTitle === item.title
            return (
              <motion.button
                type="button"
                key={item.title}
                onClick={() => setOpenTitle(isOpen ? '' : item.title)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="text-left rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl transition hover:border-cyan-300/35"
              >
                <Presentation className="mb-5 h-7 w-7 text-beige" />
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <div className="mt-4">
                  <TagList items={item.tags} />
                </div>
                {isOpen && <p className="mt-5 text-sm leading-6 text-slate-300">{item.details}</p>}
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ResearchPresentations
