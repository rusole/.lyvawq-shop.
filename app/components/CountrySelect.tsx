'use client'
import { useState } from 'react'

const countries = ["Россия", "Беларусь", "Казахстан", "Армения", "Узбекистан", "Грузия", "Германия", "США", "Франция"];

export default function CountrySelect({ value, onChange }: { value: string, onChange: (v: string) => void }) {
  const [query, setQuery] = useState(value)
  const [isOpen, setIsOpen] = useState(false)

  const filtered = countries.filter(c => c.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Страна"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setIsOpen(true)
        }}
        onFocus={() => setIsOpen(true)}
        className="w-full p-4 glass rounded-2xl outline-none focus:border-blue-500/50 transition-all font-black text-xs uppercase tracking-widest"
      />
      {isOpen && filtered.length > 0 && (
        <div className="absolute z-50 w-full mt-2 glass border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-3xl max-h-60 overflow-y-auto">
          {filtered.map(country => (
            <div
              key={country}
              onClick={() => {
                setQuery(country)
                onChange(country)
                setIsOpen(false)
              }}
              className="p-4 hover:bg-blue-500 hover:text-white cursor-pointer transition-colors text-xs font-bold uppercase"
            >
              {country}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}