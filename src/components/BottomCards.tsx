import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle } from 'lucide-react'

const avatars = [
  'https://i.pravatar.cc/80?img=1',
  'https://i.pravatar.cc/80?img=2',
  'https://i.pravatar.cc/80?img=3',
]

export default function BottomCards() {
  return (
    <section className="px-8 md:px-16 pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl p-8 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.15] backdrop-saturate-[1.8]"
        >
          <div className="flex items-center -space-x-3 mb-6">
            {avatars.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Client avatar"
                className="w-10 h-10 rounded-full border-2 border-background object-cover"
              />
            ))}
          </div>
          <p className="font-display text-4xl font-bold mb-1">15K+</p>
          <p className="text-sm text-muted-foreground mb-6">
            Clients trusting our vacuum tech
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] text-xs text-muted-foreground">
            <CheckCircle className="w-3.5 h-3.5 text-primary" />
            Trusted by farmers
          </div>
        </motion.div>

        {/* Right card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="rounded-2xl p-8 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.15] backdrop-saturate-[1.8] flex flex-col justify-between"
        >
          <div>
            <h3 className="font-display text-xl font-semibold mb-2">
              Precision vacuum sealing
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              (04%) Seal failure rate
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-foreground hover:text-muted-foreground transition-colors"
          >
            Learn how it works
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
