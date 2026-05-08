import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import Hero3DScene from '../components/Hero3DScene.jsx'
import portfolio from '../data/portfolio.json'

const roles = [
  'Healthcare Data Analyst',
  'Clinical Informatics Analyst',
  'HL7/FHIR Analyst',
  'Clinical Research Operations',
  'RCM Intelligence Analyst',
  'AI Workflow Systems',
]

const titleWords = ['Healthcare', 'Systems', '&', 'Data']

const Hero = () => {
  const { profile } = portfolio
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="hero" className="relative scroll-mt-24 overflow-hidden py-12 sm:py-16 lg:py-20">
      <motion.div
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(34,211,238,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.045)_1px,transparent_1px)] bg-[size:44px_44px] opacity-70"
        animate={{ backgroundPosition: ['0px 0px', '44px 44px'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute left-1/4 top-1/4 -z-10 h-1 w-1 rounded-full bg-cyan-200/70 shadow-[80px_40px_0_rgba(34,211,238,0.28),180px_110px_0_rgba(216,195,165,0.20),300px_34px_0_rgba(34,211,238,0.18),420px_150px_0_rgba(216,195,165,0.14)]"
        animate={{ opacity: [0.25, 0.75, 0.25], y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-16 top-32 -z-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
        animate={{ x: [-18, 16, -18], y: [8, -14, 8], opacity: [0.45, 0.78, 0.45] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] xl:gap-16">
        <div className="relative z-40 space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.09)]"
          >
            AI-Powered Healthcare Intelligence
          </motion.p>

          <div className="space-y-5">
            <h1 className="max-w-4xl text-[3rem] font-semibold leading-[0.94] tracking-[-0.055em] text-white min-[390px]:text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              {titleWords.map((word, index) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 28, letterSpacing: '-0.09em' }}
                  animate={{ opacity: 1, y: 0, letterSpacing: '-0.055em' }}
                  transition={{ duration: 0.62, delay: 0.08 + index * 0.07, ease: 'easeOut' }}
                  className="mr-3 inline-block"
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0, textShadow: ['0 0 0 rgba(34,211,238,0)', '0 0 26px rgba(34,211,238,0.28)', '0 0 0 rgba(34,211,238,0)'] }}
                transition={{ opacity: { duration: 0.6, delay: 0.42 }, y: { duration: 0.6, delay: 0.42 }, textShadow: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
                className="inline-block bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent"
              >
                Intelligence
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              className="max-w-2xl text-base font-medium leading-7 text-beige sm:text-xl sm:leading-8"
            >
              Clinical Operations • Healthcare Analytics • AI Workflow Integration
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65 }}
              className="flex min-h-12 flex-wrap items-center gap-3"
            >
              <span className="text-xs uppercase tracking-[0.16em] text-slate-500">Role Focus</span>
              <span className="relative min-w-[260px] overflow-hidden rounded-full border border-cyan-300/25 bg-white/5 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-glow">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className="inline-block"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <motion.span
                  className="ml-1 inline-block h-4 w-px translate-y-0.5 bg-cyan-200"
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1.1, repeat: Infinity }}
                />
              </span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.74 }}
              className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg"
            >
              Healthcare systems and data intelligence portfolio focused on clinical operations, healthcare analytics, informatics workflows, revenue cycle intelligence, interoperability, and responsible AI-assisted workflow integration.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.86 }}
            className="grid gap-3 min-[460px]:flex min-[460px]:flex-wrap"
          >
            {[
              ['View Projects', '#projects', ArrowRight, 'primary'],
              ['Download Resume', profile.resume, Download, 'secondary'],
              ['Contact Me', '#contact', Mail, 'secondary'],
            ].map(([label, href, Icon, variant]) => (
              <motion.a
                key={label}
                whileHover={{ y: -4, scale: 1.025 }}
                whileTap={{ scale: 0.98 }}
                href={href}
                className={`shine-button group inline-flex items-center justify-center gap-2 rounded-3xl px-6 py-3 text-sm font-semibold shadow-[0_14px_40px_rgba(2,8,23,0.28)] transition ${
                  variant === 'primary'
                    ? 'border border-cyan-200/60 bg-cyan-300 text-slate-950 hover:border-cyan-100 hover:bg-cyan-100'
                    : 'border border-cyan-300/20 bg-white/[0.07] text-slate-100 hover:border-cyan-200/60 hover:bg-cyan-300/10 hover:text-cyan-100'
                }`}
              >
                {label} <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </motion.a>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 1 }}
            className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
          >
            Healthcare Informatics Professional | USA
          </motion.p>
        </div>

        <Hero3DScene />
      </div>
    </section>
  )
}

export default Hero
