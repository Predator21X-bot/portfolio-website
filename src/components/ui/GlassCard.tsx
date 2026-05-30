import { ReactNode } from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "../../lib/utils"

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  className?: string
  glowColor?: string
}

export function GlassCard({ children, className, glowColor, ...props }: GlassCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative group rounded-2xl bg-surface/40 backdrop-blur-md border border-surfaceBorder p-6 overflow-hidden",
        className
      )}
      {...props}
    >
      {/* Subtle Glow Effect on Hover */}
      {glowColor && (
        <div 
          className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
          style={{
            background: `radial-gradient(circle at center, ${glowColor}20 0%, transparent 70%)`
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
