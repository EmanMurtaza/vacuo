import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="px-8 md:px-16 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
          Ready to start?
        </p>
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-10">
          Let's keep it{' '}
          <span className="text-primary">fresh</span>
        </h2>
        <a
          href="#"
          className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/[0.15] text-sm font-medium hover:bg-white/[0.05] transition-colors"
        >
          Get started
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
        </a>
      </motion.div>
    </section>
  )
}
