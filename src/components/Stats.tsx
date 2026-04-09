import { motion } from 'framer-motion'

const stats = [
  { value: '98%', label: 'Freshness retention' },
  { value: '24h', label: 'Average delivery time' },
  { value: '2M+', label: 'Packages delivered' },
  { value: '0.04%', label: 'Seal failure rate' },
]

export default function Stats() {
  return (
    <section className="px-8 md:px-16 py-24">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <p className="font-display text-5xl md:text-7xl font-bold text-primary mb-2">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
