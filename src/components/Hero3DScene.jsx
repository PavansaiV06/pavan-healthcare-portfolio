import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Activity, BarChart3, FileText, Network, ShieldCheck, Stethoscope } from 'lucide-react'
import { useState } from 'react'

const tiltSpring = { stiffness: 180, damping: 22, mass: 0.8 }

const cards = [
  { label: 'Claims Intelligence', meta: 'RCM signal', icon: Activity, position: 'left-[4%] top-[14%]', mobile: true },
  { label: 'Clinical Operations', meta: 'Care workflow', icon: Stethoscope, position: 'left-[0%] top-[42%]' },
  { label: 'Research Systems', meta: 'GCP-ready', icon: FileText, position: 'left-[8%] bottom-[10%]', mobile: true },
  { label: 'HL7/FHIR', meta: 'Interop layer', icon: Network, position: 'right-[6%] top-[14%]', mobile: true },
  { label: 'AI Workflow Validation', meta: 'Human review', icon: ShieldCheck, position: 'right-[0%] top-[42%]' },
  { label: 'Revenue Cycle Analytics', meta: 'Denials insight', icon: BarChart3, position: 'right-[8%] bottom-[10%]' },
]

const particles = [
  'left-[18%] top-[18%]',
  'left-[28%] top-[72%]',
  'right-[18%] top-[24%]',
  'right-[24%] bottom-[20%]',
  'left-[49%] top-[10%]',
  'left-[52%] bottom-[12%]',
]

const FloatingDomainCard = ({ card, index }) => {
  const Icon = card.icon
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), tiltSpring)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), tiltSpring)

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const reset = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.25 + index * 0.07 }}
      className={`absolute z-30 hidden ${card.position} md:block`}
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={reset}
        animate={{
          y: [0, index % 2 === 0 ? -8 : 8, 0],
          boxShadow: [
            '0 18px 45px rgba(2,8,23,0.38), 0 0 18px rgba(34,211,238,0.06)',
            '0 22px 55px rgba(2,8,23,0.42), 0 0 28px rgba(34,211,238,0.12)',
            '0 18px 45px rgba(2,8,23,0.38), 0 0 18px rgba(34,211,238,0.06)',
          ],
        }}
        whileHover={{ scale: 1.045 }}
        transition={{ duration: 5.2 + index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
        className="w-48 rounded-2xl border border-white/10 bg-slate-950/82 p-3 shadow-[0_18px_45px_rgba(2,8,23,0.38),0_0_22px_rgba(34,211,238,0.07)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-3">
          <span className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-2 text-cyan-100">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold leading-5 text-slate-100">{card.label}</p>
            <p className="text-[11px] text-slate-400">{card.meta}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const CompactMobileCard = ({ card, index }) => {
  const Icon = card.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.3 + index * 0.08 }}
      className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/78 px-3 py-2 text-xs font-semibold text-slate-100 backdrop-blur-xl"
    >
      <Icon className="h-4 w-4 text-cyan-200" />
      {card.label}
    </motion.div>
  )
}

const Hero3DScene = () => {
  const [imageError, setImageError] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), tiltSpring)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), tiltSpring)
  const profileX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), tiltSpring)
  const profileY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-6, 6]), tiltSpring)

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const reset = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div className="relative mx-auto flex min-h-[520px] w-full max-w-[760px] items-center justify-center overflow-hidden rounded-[2.25rem] sm:min-h-[600px] lg:min-h-[620px]">
      <motion.div
        className="absolute inset-0 z-0 rounded-[2.25rem] border border-white/10 bg-[linear-gradient(rgba(34,211,238,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(216,195,165,0.045)_1px,transparent_1px)] bg-[size:32px_32px] shadow-[inset_0_0_90px_rgba(34,211,238,0.08)]"
        animate={{ backgroundPosition: ['0px 0px', '32px 32px'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-x-16 top-20 z-0 h-80 rounded-full bg-cyan-300/10 blur-3xl"
        animate={{ x: [-14, 12, -14], y: [8, -8, 8], opacity: [0.42, 0.74, 0.42] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-16 left-20 z-0 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl"
        animate={{ x: [10, -12, 10], y: [-6, 8, -6], opacity: [0.24, 0.5, 0.24] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      {particles.map((position, index) => (
        <motion.span
          key={position}
          className={`absolute ${position} z-10 h-1.5 w-1.5 rounded-full bg-cyan-200/70 shadow-[0_0_14px_rgba(34,211,238,0.55)]`}
          animate={{ opacity: [0.18, 0.75, 0.18], scale: [0.8, 1.18, 0.8], y: [0, index % 2 === 0 ? -8 : 8, 0] }}
          transition={{ duration: 4.8 + index * 0.35, repeat: Infinity, ease: 'easeInOut', delay: index * 0.18 }}
        />
      ))}

      <div className="absolute left-1/2 top-1/2 z-10 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 sm:h-[470px] sm:w-[470px]">
        <motion.div
          className="hero-ring pointer-events-none inset-0 border-cyan-300/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
          style={{ rotateX: 68 }}
        />
        <motion.div
          className="hero-ring pointer-events-none inset-10 border-sky-300/25 opacity-80"
          animate={{ rotate: -360 }}
          transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
          style={{ rotateX: 68 }}
        />
        <motion.div
          className="hero-ring pointer-events-none inset-20 hidden border-blue-300/20 opacity-60 sm:block"
          animate={{ rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          style={{ rotateX: 68 }}
        />
        <motion.div className="absolute inset-0" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
          <motion.span
            className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.75)]"
            animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <motion.div className="absolute inset-10" animate={{ rotate: -360 }} transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}>
          <motion.span
            className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-beige shadow-[0_0_14px_rgba(216,195,165,0.65)]"
            animate={{ scale: [0.85, 1.3, 0.85], opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <motion.div className="absolute inset-20 hidden sm:block" animate={{ rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}>
          <motion.span
            className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-sky-200 shadow-[0_0_14px_rgba(125,211,252,0.65)]"
            animate={{ scale: [0.75, 1.2, 0.75], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={reset}
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: [1, 1.012, 1], y: [0, -7, 0] }}
        transition={{ opacity: { duration: 0.6 }, scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
        style={{ rotateX, rotateY, x: profileX, y: profileY, transformStyle: 'preserve-3d', willChange: 'transform' }}
        whileHover={{ scale: 1.018 }}
        className="relative z-20 h-[390px] w-[290px] rounded-[2rem] border border-cyan-300/15 bg-slate-950/88 p-3 shadow-[0_34px_100px_rgba(2,8,23,0.62),0_0_62px_rgba(34,211,238,0.18)] backdrop-blur-xl sm:h-[460px] sm:w-[360px] sm:p-4"
      >
        <motion.div
          className="absolute -inset-10 -z-10 rounded-full bg-cyan-300/14 blur-3xl"
          animate={{ scale: [1, 1.075, 1], opacity: [0.48, 0.82, 0.48] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="h-full overflow-hidden rounded-[1.55rem] border border-cyan-300/20 bg-cyan-300/10 sm:rounded-[1.85rem]" style={{ transform: 'translateZ(34px)' }}>
          {!imageError ? (
            <img
              src="/profile.jpg"
              alt="Pavan Sai"
              className="h-full w-full object-cover object-[center_28%] contrast-[1.03]"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.24),_transparent_44%),#081426]">
              <Stethoscope className="h-20 w-20 text-cyan-100" />
            </div>
          )}
        </div>
      </motion.div>

      {cards.map((card, index) => (
        <FloatingDomainCard key={card.label} card={card} index={index} />
      ))}

      <div className="absolute bottom-5 left-5 right-5 z-30 flex flex-wrap justify-center gap-2 md:hidden">
        {cards.filter((card) => card.mobile).map((card, index) => (
          <CompactMobileCard key={card.label} card={card} index={index} />
        ))}
      </div>
    </div>
  )
}

export default Hero3DScene
