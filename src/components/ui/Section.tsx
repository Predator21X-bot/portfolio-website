import { ReactNode } from "react"
import { motion, HTMLMotionProps } from "framer-motion"

interface SectionProps extends HTMLMotionProps<"section"> {
  children: ReactNode
  id: string
  className?: string
}

export function Section({ children, id, className, ...props }: SectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`py-20 md:py-32 relative ${className || ""}`}
      {...props}
    >
      {children}
    </motion.section>
  )
}
