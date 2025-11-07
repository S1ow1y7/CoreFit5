
'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Contact Us', href: '/contact' },
  ]

  return (
    <nav className="bg-card shadow-lg fixed top-0 left-0 right-0 z-50 border-border border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 sm:h-16">
          <div className="flex items-center">
            <motion.div whileHover="hovered" className="flex items-center gap-2 flex-shrink-0">
              <Link href="/" className="flex items-center gap-2">
                <motion.img 
                  src="/images/Icon.svg" 
                  alt="CoreFit" 
                  className="h-7 w-7 lg:h-8 lg:w-8 will-change-transform"
                  variants={{ hovered: { rotate: 360 }, initial: { rotate: 0 } }}
                  initial={false}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
                <span className="relative inline-block">
                  <motion.span 
                    className="text-lg sm:text-xl lg:text-2xl font-semibold text-foreground leading-none block"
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
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
                      mixBlendMode: 'screen'
                    }}
                    variants={{ hovered: { x: ['-120%', '120%'] }, initial: { x: '-120%' } }}
                    initial={false}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-base lg:text-lg xl:text-xl text-foreground hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary transition-colors duration-200 p-2"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-border bg-card"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-base text-foreground hover:text-primary hover:bg-primary/5 rounded-md transition-colors duration-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}


