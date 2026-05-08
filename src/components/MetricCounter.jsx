import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

const MetricCounter = ({ value, label, detail, delay = 0, children }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const numeric = Number.parseInt(value, 10)
  const count = useMotionValue(0)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 220, damping: 24 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { stiffness: 220, damping: 24 })
  const rounded = useTransform(count, (latest) => {
    if (Number.isNaN(numeric)) return value
    return `${Math.round(latest)}${value.includes('+') ? '+' : ''}`
  })

  useEffect(() => {
    if (!inView || Number.isNaN(numeric)) return undefined
    const controls = animate(count, numeric, {
      duration: 1.4,
      delay,
      ease: 'easeOut',
    })
    return controls.stop
  }, [count, delay, inView, numeric])

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay }}
      whileHover={{ y: -7 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
      className="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur-xl transition-colors duration-300 hover:border-cyan-300/35 sm:rounded-[2rem]"
    >
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
      <motion.div
        className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: delay + 0.2 }}
      />
      <div className="absolute -right-14 -top-14 h-32 w-32 rounded-full bg-cyan-300/0 blur-3xl transition duration-300 group-hover:bg-cyan-300/10" />
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10">
        {children}
      </div>
      <motion.p className="text-2xl font-semibold leading-tight text-white sm:text-3xl">{Number.isNaN(numeric) ? value : rounded}</motion.p>
      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-beige">{label}</p>
      <p className="mt-3 text-sm leading-6 text-slate-300">{detail}</p>
    </motion.div>
  )
}

export default MetricCounter
