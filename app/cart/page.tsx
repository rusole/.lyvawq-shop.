'use client'

import { useCart } from '../store/useCart'
import CountrySelect from '../components/CountrySelect' 
import Header from '../components/Header'
import { useState, useEffect } from 'react'
import { Trash2, ArrowLeft, CreditCard, Truck } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
  const items = useCart((state: any) => state.items)
  const removeItem = useCart((state: any) => state.removeItem)
  const [country, setCountry] = useState('')
  const [mounted, setMounted] = useState(false)

<<<<<<< HEAD
=======
  // Исправляем ошибку гидратации (чтобы клиент и сервер совпали)
>>>>>>> 7a204c53f8dc7a926e83acd51bd50b32c4250b36
  useEffect(() => {
    setMounted(true)
  }, [])

  const total = items.reduce((sum: number, item: any) => {
    const price = parseFloat(item.price.replace('$', ''))
    return sum + (price * item.quantity)
  }, 0)

  if (!mounted) return null

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-8 bg-background text-foreground">
        <Header />
        <h1 className="text-4xl font-black italic uppercase tracking-tighter">Корзина пуста</h1>
        <Link href="/" className="px-8 py-4 bg-blue-500 text-white font-black rounded-2xl hover:scale-105 transition-all uppercase text-[10px] tracking-[0.3em]">
          Вернуться в магазин
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-8 max-w-[1400px] mx-auto bg-background text-foreground">
      <Header />
      
      <div className="flex flex-col lg:flex-row gap-20">
<<<<<<< HEAD
=======
        {/* Левая часть: Список товаров */}
>>>>>>> 7a204c53f8dc7a926e83acd51bd50b32c4250b36
        <div className="flex-1 space-y-8">
          <Link href="/" className="flex items-center gap-2 text-zinc-500 hover:text-blue-500 transition-colors font-black text-[10px] tracking-widest uppercase mb-12">
            <ArrowLeft size={16} /> Назад к покупкам
          </Link>
          
          <h1 className="text-6xl font-black italic uppercase tracking-tighter mb-12 text-blue-500">Checkout</h1>
          
          <div className="space-y-6">
            {items.map((item: any) => (
              <div key={item.id} className="glass p-6 rounded-[2.5rem] flex items-center gap-8 group border border-white/5">
                <div className="w-24 h-24 glass rounded-2xl p-2 flex items-center justify-center shrink-0">
                  <img src={item.image} alt={item.name} className="max-h-full object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-black uppercase italic text-xl">{item.name}</h3>
                  <p className="opacity-40 text-xs font-bold tracking-widest">{item.brand} x {item.quantity}</p>
                </div>
                <div className="text-xl font-black text-blue-500">{item.price}</div>
                <button 
                  onClick={() => removeItem(item.id)} 
                  className="p-4 text-zinc-500 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>

<<<<<<< HEAD
=======
        {/* Правая часть: Форма */}
>>>>>>> 7a204c53f8dc7a926e83acd51bd50b32c4250b36
        <div className="w-full lg:w-[450px]">
          <div className="glass p-10 rounded-[3rem] sticky top-32 border border-blue-500/20 shadow-2xl shadow-blue-500/5">
            <h2 className="text-2xl font-black uppercase italic mb-8 flex items-center gap-3">
              <Truck size={24} className="text-blue-500" /> Доставка
            </h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="ИМЯ" className="w-full p-4 glass rounded-2xl outline-none font-black text-xs uppercase tracking-widest focus:border-blue-500/50 transition-all" />
                <input required placeholder="ФАМИЛИЯ" className="w-full p-4 glass rounded-2xl outline-none font-black text-xs uppercase tracking-widest focus:border-blue-500/50 transition-all" />
              </div>
              <CountrySelect value={country} onChange={setCountry} />
              <input required placeholder="ГОРОД" className="w-full p-4 glass rounded-2xl outline-none font-black text-xs uppercase tracking-widest focus:border-blue-500/50 transition-all" />
              <input required placeholder="АДРЕС" className="w-full p-4 glass rounded-2xl outline-none font-black text-xs uppercase tracking-widest focus:border-blue-500/50 transition-all" />
              <input required type="email" placeholder="EMAIL" className="w-full p-4 glass rounded-2xl outline-none font-black text-xs uppercase tracking-widest focus:border-blue-500/50 transition-all" />
            </div>

            <div className="mt-12 space-y-4 pt-8 border-t border-white/5">
              <div className="flex justify-between font-bold opacity-40 text-[10px] tracking-[0.2em] uppercase">
                <span>Итого к оплате:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-3xl font-black italic">
                <span>TOTAL:</span>
                <span className="text-blue-500">${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full mt-12 py-8 bg-blue-500 text-white font-black uppercase tracking-[0.3em] rounded-[2.5rem] text-xs hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-3">
              Оплатить сейчас
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}