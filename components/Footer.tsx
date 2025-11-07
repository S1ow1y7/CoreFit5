'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div whileHover="hovered" className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <motion.img
                src="/images/Icon.svg"
                alt="CoreFit"
                className="h-6 w-6 will-change-transform"
                variants={{ hovered: { rotate: 360 }, initial: { rotate: 0 } }}
                initial={false}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
              <span className="relative inline-block">
                <motion.span
                  className="text-lg font-semibold text-foreground leading-none block"
                  variants={{ hovered: { scale: 1.03 }, initial: { scale: 1 } }}
                  initial={false}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  CoreFit
                </motion.span>
                <motion.span
                  aria-hidden
                  className="absolute inset-0 pointer-events-none -skew-x-12"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
                    mixBlendMode: 'screen',
                  }}
                  variants={{ hovered: { x: ['-120%', '120%'] }, initial: { x: '-120%' } }}
                  initial={false}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </span>
            </Link>
          </motion.div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link>
            <Link href="/pricing" className="text-muted-foreground hover:text-primary transition-colors">Pricing</Link>
            <Link href="/reviews" className="text-muted-foreground hover:text-primary transition-colors">Reviews</Link>
            <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link>
          </nav>

          <div className="flex flex-col items-center gap-2">
            <p className="text-xs text-muted-foreground">© {year} CoreFit. All rights reserved.</p>
            <p className="text-xs text-muted-foreground/60 italic">This is an example website for demonstration purposes</p>
          </div>
        </div>
      </div>
    </footer>
  )
}


