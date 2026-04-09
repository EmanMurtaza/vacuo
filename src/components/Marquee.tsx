import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'

const checklist = [
  { label: 'Preserve', done: false },
  { label: 'Fast Seal', done: true },
  { label: 'Ship', done: false },
  { label: 'Track', done: false },
]

export default function Marquee() {
  return (
    <section className="relative px-8 md:px-16 py-24 overflow-hidden">
      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="font-display text-4xl md:text-6xl font-bold mb-16"
      >
        Simple / Smart /{' '}
        <span className="text-primary">Sealing</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Stat card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl p-8 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.15] backdrop-saturate-[1.8]"
        >
          <p className="font-display text-5xl font-bold mb-2">25%</p>
          <p className="text-sm text-muted-foreground mb-6">
            Freshness retention improvement
          </p>
          <button className="px-6 py-2.5 rounded-full border border-white/[0.15] text-sm hover:bg-white/[0.05] transition-colors">
            Learn more
          </button>
        </motion.div>

        {/* Feature checklist */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-4 justify-center"
        >
          {checklist.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-3 border-b border-white/[0.1]"
            >
              <span className="text-sm">{item.label}</span>
              {item.done && (
                <div className="flex items-center gap-1.5 text-xs text-primary">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom CTA row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-t border-white/[0.1]"
      >
        <p className="text-sm text-muted-foreground max-w-md">
          Start your order and get a free vacuum starter kit
        </p>
        <button className="flex items-center justify-center w-12 h-12 rounded-full border border-white/[0.15] hover:bg-white/[0.05] transition-colors">
          <ArrowUpRight className="w-5 h-5" />
        </button>
      </motion.div>

      {/* Fresh Pack Awards badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="absolute top-8 right-8 md:right-16 w-24 h-24 rounded-full bg-foreground text-background flex flex-col items-center justify-center text-center"
      >
        <span className="text-[10px] font-bold uppercase leading-tight">
          Fresh Pack
        </span>
        <span className="text-[9px] uppercase">Awards</span>
      </motion.div>
    </section>
  )
}
