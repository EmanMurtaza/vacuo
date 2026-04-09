import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle } from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const codeChips = ['S-05', 'S-10', 'S-14', 'S-15']

export default function Services() {
  return (
    <section className="px-8 md:px-16 py-24">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
          What we offer
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-bold">
          Vacuum{' '}
          <span className="text-primary">Supply</span>
        </h2>
      </motion.div>

      {/* 3-column grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {/* Left */}
        <motion.div variants={itemVariants} className="flex flex-col justify-between">
          <div>
            <p className="text-lg font-display font-semibold mb-4">
              VACUO is a Premier Freshness Distributor
            </p>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              We partner with local farms and producers to deliver vacuum-sealed
              freshness directly to your doorstep, preserving taste and nutrition
              at every step.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-foreground hover:text-muted-foreground transition-colors"
          >
            Learn More
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Center */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4">
          <div className="rounded-2xl p-8 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.15] backdrop-saturate-[1.8]">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Certified Vacuum Materials</span>
            </div>
            <p className="text-xs text-muted-foreground">
              All materials meet FDA food-safety standards for long-term
              freshness preservation.
            </p>
          </div>
          <div className="rounded-2xl p-8 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.15] backdrop-saturate-[1.8]">
            <p className="text-sm font-medium mb-4">Sealing Service</p>
            <div className="flex flex-wrap gap-2">
              {codeChips.map((code) => (
                <span
                  key={code}
                  className="px-3 py-1.5 rounded-full bg-white/[0.05] text-xs font-mono text-muted-foreground"
                >
                  {code}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl p-8 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.15] backdrop-saturate-[1.8] flex flex-col justify-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">
            Trusted expert
          </p>
          <p className="font-display text-3xl font-bold mb-3">10+</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Years of experience in vacuum sealing technology, food preservation
            science, and cold-chain logistics.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
