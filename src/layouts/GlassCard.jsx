import { motion } from 'framer-motion'

const GlassCard = ({ title, subtitle, tag, children, className = '' }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl transition-shadow duration-300 hover:border-cyan-300/40 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.16),_transparent_30%),radial-gradient(circle_at_right,_rgba(216,195,165,0.12),_transparent_30%)] opacity-80"></div>
      <div className="relative space-y-4">
        {tag && <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-cyan-100">{tag}</span>}
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-slate-100">{title}</h3>
          {subtitle && <p className="text-slate-300">{subtitle}</p>}
        </div>
        <div className="text-slate-300">{children}</div>
      </div>
    </motion.div>
  )
}

export default GlassCard
