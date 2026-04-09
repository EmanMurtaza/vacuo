import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'How does vacuum sealing preserve freshness?',
    a: 'Vacuum sealing removes air from the packaging, eliminating oxygen that causes oxidation and bacterial growth. This process extends shelf life by up to 5x compared to traditional packaging methods.',
  },
  {
    q: 'What is your delivery timeframe?',
    a: 'We offer 24-hour delivery nationwide. Orders placed before 2 PM are sealed and shipped the same day, arriving at your door by the next morning via our temperature-controlled fleet.',
  },
  {
    q: 'Can I customize my order?',
    a: 'Absolutely. We offer fully customizable boxes where you choose your proteins, produce, and portion sizes. You can also set up recurring orders with flexible schedules.',
  },
  {
    q: 'What happens if a seal fails?',
    a: 'Our seal failure rate is just 0.04%. In the rare event of a compromised seal, our quality sensors detect it before shipping. If any issue reaches you, we replace the order at no charge within 24 hours.',
  },
  {
    q: 'Is your packaging eco-friendly?',
    a: 'Yes. All our vacuum bags are made from 100% recyclable materials, and our insulation liners are compostable. We are committed to zero-waste operations by 2027.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="px-8 md:px-16 py-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
        {/* Left */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            FAQ
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Common questions
          </h2>
        </div>

        {/* Right */}
        <div className="md:col-span-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-white/[0.1]">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-6 text-left gap-4"
              >
                <span className="text-sm md:text-base font-medium">
                  {faq.q}
                </span>
                <span className="flex-shrink-0">
                  {openIndex === i ? (
                    <Minus className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <Plus className="w-4 h-4 text-muted-foreground" />
                  )}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-muted-foreground pb-6 leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
