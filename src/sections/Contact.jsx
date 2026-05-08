import { motion } from 'framer-motion'
import { Code2, Download, Link2, Mail, Phone } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import portfolio from '../data/portfolio.json'

const Contact = () => {
  const { profile, targetRoles } = portfolio

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Smarter Healthcare Systems"
          description="Recruiter-focused contact area for healthcare analytics, informatics, RCM, claims, EHR, clinical research, HL7/FHIR, and AI healthcare workflow opportunities."
        />
        <div className="grid gap-8 lg:grid-cols-[0.95fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">{profile.brand}</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">{profile.name}</h3>
            <p className="mt-4 leading-8 text-slate-300">{profile.summary}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200">
                <Link2 className="h-5 w-5" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200">
                <Code2 className="h-5 w-5" /> GitHub
              </a>
              <span className="inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm font-semibold text-slate-200">
                <Mail className="h-5 w-5 text-beige" /> {profile.email}
              </span>
              <span className="inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm font-semibold text-slate-200">
                <Phone className="h-5 w-5 text-beige" /> {profile.phone}
              </span>
            </div>
            <a href={profile.resume} className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
              Download Resume <Download className="h-4 w-4" />
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.08 }}
            className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Target roles</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {targetRoles.map((role) => (
                <span key={role} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300">
                  {role}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
