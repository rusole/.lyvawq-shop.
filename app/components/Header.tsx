'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '../store/useCart'
import { ShoppingCart, Moon, Sun, LayoutGrid } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDark, setIsDark] = useState(false)
  
  const cartItems = useCart((state: any) => state.items)
  const itemsCount = cartItems.reduce((acc: number, item: any) => acc + item.quantity, 0)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    if (document.documentElement.classList.contains('dark')) setIsDark(true)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    if (isDark) {
      html.classList.remove('dark')
      setIsDark(false)
    } else {
      html.classList.add('dark')
      setIsDark(true)
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-[1400px] mx-auto px-8">
        <div className={`glass flex items-center justify-between px-8 py-4 rounded-[2rem] transition-all duration-500 ${isScrolled ? 'shadow-2xl border-white/10' : 'border-transparent'}`}>
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform duration-500">
              <LayoutGrid size={20} className="text-white" />
            </div>
            <span className="font-black text-xl italic tracking-tighter uppercase">.lyvawq <span className="text-blue-500">Shop</span></span>
          </Link>

          <div className="flex items-center gap-6">
            <button onClick={toggleTheme} className="p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors">
              {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-zinc-600" />}
            </button>

            <Link href="/cart" className="relative p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors group">
              <ShoppingCart size={20} className="group-hover:text-blue-500 transition-colors" />
              {itemsCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-blue-500 text-white text-[10px] font-black flex items-center justify-center rounded-full shadow-lg shadow-blue-500/40">
                  {itemsCount}
                </span>
              )}
            </Link>

            <div className="w-10 h-10 rounded-full border-2 border-blue-500/20 p-0.5">
              <div className="w-full h-full bg-zinc-200 dark:bg-white/10 rounded-full overflow-hidden grayscale hover:grayscale-0 transition-all">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ruslan" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}