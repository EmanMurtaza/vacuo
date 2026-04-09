import { ShoppingCart } from 'lucide-react'

const navLinks = ['Home', 'About', 'Products', 'Contacts']

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 bg-black/40 backdrop-blur-md border-b border-white/[0.06]">
      <a href="#" className="font-display text-xl font-bold tracking-tight text-foreground">
        VACUO
      </a>

      <ul className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] transition-colors duration-300">
        <ShoppingCart className="w-4 h-4 text-foreground" />
      </button>
    </nav>
  )
}
