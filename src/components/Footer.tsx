import { ArrowUpRight } from 'lucide-react'

const productLinks = ['Fresh Boxes', 'Meal Kits', 'Bulk Orders', 'Gift Packs']
const companyLinks = ['About', 'Careers', 'Press', 'Blog']
const supportLinks = ['Help Center', 'Contact', 'Shipping', 'Returns']

const socials = [
  { name: 'Twitter', href: '#' },
  { name: 'LinkedIn', href: '#' },
  { name: 'Instagram', href: '#' },
]

export default function Footer() {
  return (
    <footer className="px-8 md:px-16 pt-24 pb-12 border-t border-white/[0.1]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-xl font-bold mb-3">VACUO</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Premium vacuum-sealed fresh food, delivered to your door.
          </p>
        </div>

        {/* Product */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Product
          </p>
          <ul className="flex flex-col gap-3">
            {productLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Company
          </p>
          <ul className="flex flex-col gap-3">
            {companyLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Support
          </p>
          <ul className="flex flex-col gap-3">
            {supportLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.1]">
        <p className="text-xs text-muted-foreground">
          &copy; 2026 Vacuo. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {social.name}
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
