import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Source',
    desc: 'We hand-pick produce from trusted local farms, ensuring peak ripeness and quality before anything is sealed.',
  },
  {
    num: '02',
    title: 'Seal',
    desc: 'Industrial-grade vacuum technology removes air and locks in freshness, extending shelf life by up to 5x.',
  },
  {
    num: '03',
    title: 'Ship',
    desc: 'Temperature-controlled logistics deliver your order within 24 hours of sealing, nationwide.',
  },
  {
    num: '04',
    title: 'Savor',
    desc: 'Open your package to farm-fresh flavor, texture, and nutrition — as if you picked it yourself.',
  },
]

export default function Process() {
  return (
    <section className="px-8 md:px-16 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
          How it works
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-bold">
          The Process
        </h2>
        <p className="font-display text-4xl md:text-6xl font-bold text-primary">
          From harvest to your table
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative rounded-2xl p-8 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.15] backdrop-saturate-[1.8] overflow-hidden"
          >
            {/* Hover top border line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

            <span className="font-mono text-xs text-primary mb-4 block">
              {step.num}
            </span>
            <h3 className="font-display text-lg font-semibold mb-3">
              {step.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
