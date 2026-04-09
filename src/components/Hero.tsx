import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 pt-24 pb-16">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Emily Harper — Founder &amp; CEO
          </p>
          <p className="text-sm text-muted-foreground max-w-[220px] uppercase leading-relaxed">
            Vacuum packs keep flavor alive to your door
          </p>
        </motion.div>

        {/* Right side — Make order button animates in */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <button className="px-8 py-3 rounded-full border border-white/[0.15] text-sm font-medium hover:bg-white/[0.05] transition-colors">
            Make order
          </button>
        </motion.div>
      </div>

      {/* Large headline animates in */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mt-12 font-display font-bold uppercase leading-[0.9] tracking-tight text-[clamp(3rem,12vw,10rem)]"
      >
        Fresh Delivery
      </motion.h1>
    </section>
  )
}
