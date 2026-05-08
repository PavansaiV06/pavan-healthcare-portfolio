import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const spring = { stiffness: 220, damping: 24, mass: 0.7 }

const TiltCard = ({ children, className = '', intensity = 10, hoverY = -6, as: Component = motion.div, transition, ...motionProps }) => {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [intensity, -intensity]), spring)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-intensity, intensity]), spring)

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
    <div className="perspective-stage">
      <Component
        {...motionProps}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ y: hoverY, scale: 1.008 }}
        transition={transition ?? { type: 'spring', stiffness: 260, damping: 22 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
        className={`depth-card group/tilt relative transition-colors duration-300 hover:border-cyan-300/35 ${className}`}
      >
        <div className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px scale-x-0 bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent opacity-0 transition duration-300 group-hover/tilt:scale-x-100 group-hover/tilt:opacity-100" />
        <div className="pointer-events-none absolute -right-20 -top-20 z-0 h-48 w-48 rounded-full bg-cyan-300/0 blur-3xl transition duration-300 group-hover/tilt:bg-cyan-300/10" />
        {children}
      </Component>
    </div>
  )
}

export default TiltCard
