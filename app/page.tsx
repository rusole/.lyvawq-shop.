'use client'

import { useState } from 'react'
import Header from './components/Header'
import ScrollReveal from './components/ScrollReveal'
import { useCart } from './store/useCart'
import { 
  Keyboard, MousePointer2, Square, 
  Zap, X, Plus 
} from 'lucide-react'

const DATA = [
  // --- КЛАВИАТУРЫ ---
  { id: 1, type: 'kb', name: "Wooting 80HE", brand: "Wooting", image: "/images/Wooting 80HE.png", price: "$290", specs: "80% Layout, Hall Effect", description: "The gold standard for competitive gaming. Adjustable actuation from 0.1 to 4.0mm.", features: ["Rapid Trigger", "0.1mm Actuation", "8000Hz"] },
  { id: 2, type: 'kb', name: "Wobkey Rainy75 Pro", brand: "Wobkey", image: "/images/Wobkey Rainy75 Pro.png", price: "$150", specs: "75% Layout, Aluminum", description: "Premium sound meets high-end build quality. Best 'thock' out of the box.", features: ["CNC Aluminum", "Flex-cut PCB", "Gasket Mount"] },
  { id: 3, type: 'kb', name: "Wlmouse HUAN63 HE", brand: "Wlmouse", image: "/images/Wlmouse HUAN63 HE.png", price: "$180", specs: "60% Magnetic switches", description: "Ultra-compact performance powerhouse with magnetic response technology.", features: ["Magnetic Axis", "Compact", "Low Latency"] },
  { id: 4, type: 'kb', name: "Pwnage Zenblade 65 V2", brand: "Pwnage", image: "/images/Pwnage Zenblade 65 V2.png", price: "$210", specs: "65% Optical switches", description: "Magnesium base and optical precision for the ultimate competitive edge.", features: ["Magnesium Base", "Optical Switch", "8K Polling"] },
  { id: 5, type: 'kb', name: "NuPhy Air60 HE", brand: "NuPhy", image: "/images/NuPhy Air60 HE.png", price: "$140", specs: "60% Low Profile HE", description: "World's first low-profile magnetic switch keyboard. Travel-friendly speed.", features: ["Low Profile", "Magnetic", "Wireless"] },
  { id: 6, type: 'kb', name: "Mikit Meet68 Ultra", brand: "Mikit", image: "/images/Mikit Meet68 Ultra.png", price: "$130", specs: "68 Keys Gasket", description: "Unique aesthetics combined with a sophisticated typing experience.", features: ["Gasket Mount", "Dye-Sub PBT", "Hot-swap"] },
  { id: 7, type: 'kb', name: "MAD LIGHT 60 HE", brand: "MAD LIGHT", image: "/images/MAD LIGHT 60 HE.png", price: "$170", specs: "60% 8K Polling", description: "Engineered for speed. 8000Hz polling rate for near-zero input lag.", features: ["8000Hz", "Rapid Trigger", "Custom Software"] },
  { id: 8, type: 'kb', name: "LUMINKEY75 V2 HE", brand: "LUMINKEY", image: "/images/LUMINKEY75 V2 HE.png", price: "$230", specs: "75% Aluminum HE", description: "A luxury beast. Full aluminum body with magnetic switch performance.", features: ["Full Aluminum", "Hall Effect", "Premium Finish"] },
  { id: 9, type: 'kb', name: "IQUNIX EZ80", brand: "IQUNIX", image: "/images/IQUNIX EZ80.png", price: "$190", specs: "80% Retro HE", description: "Retro-futuristic design with the latest Hall Effect tech.", features: ["Retro Design", "Magnetic", "Gasket"] },
  { id: 10, type: 'kb', name: "IQUNIX EV63 HE", brand: "IQUNIX", image: "/images/IQUNIX EV63 HE.png", price: "$160", specs: "60% Transparent", description: "See-through aesthetics meets lightning-fast gaming performance.", features: ["Transparent Shell", "Rapid Trigger", "RGB Lighting"] },
  { id: 11, type: 'kb', name: "Epomaker Magforce 68", brand: "Epomaker", image: "/images/Epomaker Magforce 68.png", price: "$99", specs: "68 Keys Magnetic", description: "The most accessible magnetic switch keyboard for high-speed gaming.", features: ["Budget Friendly", "Magnetic", "Compact"] },
  { id: 12, type: 'kb', name: "DrunkDeer A75 Ultra HE", brand: "DrunkDeer", image: "/images/DrunkDeer A75 Ultra HE.png", price: "$135", specs: "75% Metal Knob", description: "Precision control with a dedicated volume knob and HE speed.", features: ["Metal Knob", "Magnetic", "Stabilized Typing"] },
  { id: 13, type: 'kb', name: "AULA HERO84 HE", brand: "AULA", image: "/images/AULA HERO84 HE (1).png", price: "$110", specs: "84 Keys Gaming", description: "Solid build with Hall Effect switches at an unbeatable price point.", features: ["Hot-swap", "HE Switches", "Solid Case"] },
  { id: 14, type: 'kb', name: "Logitech G PRO X TKL RAPID", brand: "Logitech", image: "/images/Logitech G PRO X TKL RAPID.png", price: "$199", specs: "TKL Optical-Magnetic", description: "Logitech's foray into magnetic tech. Designed with top tier pros.", features: ["Rapid Trigger", "LIGHTSPEED", "PRO-grade"] },
  { id: 15, type: 'kb', name: "SteelSeries Apex Pro TKL Gen 3", brand: "SteelSeries", image: "/images/SteelSeries Apex Pro TKL Gen 3.png", price: "$249", specs: "TKL OmniPoint 3.0", description: "The legacy continues. Faster, more stable, and more precise than ever.", features: ["OmniPoint 3.0", "OLED Screen", "Dual-Actuation"] },

  // --- МЫШКИ ---
  { id: 16, type: 'mouse', name: "Pulsar ZywOo the Chosen", brand: "Pulsar", image: "/images/Pulsar ZywOo.png", price: "$120", specs: "X2 V2 Shape", description: "Official ZywOo signature edition. Optimized for the best player in the world.", features: ["Limited Edition", "PAW3395", "4K Polling"] },
  { id: 17, type: 'mouse', name: "Wlmouse Beast X Max", brand: "Wlmouse", image: "/images/Wlmouse Beast X Max.png", price: "$160", specs: "Magnesium Alloy", description: "Unbelievable weight. Magnesium alloy shell for maximum performance.", features: ["39g Weight", "8000Hz", "Magnesium"] },
  { id: 18, type: 'mouse', name: "Wlmouse YING", brand: "Wlmouse", image: "/images/Wlmouse YING.png", price: "$155", specs: "Black, Omron Opticals", description: "Symmetrical masterpiece with the crispest optical switches available.", features: ["Omron Optical", "8K Ready", "Symmetrical"] },
  { id: 19, type: 'mouse', name: "Razer Viper V3 Pro", brand: "Razer", image: "/images/Razer Viper V3 Pro.png", price: "$160", specs: "White, 35K Focus Pro", description: "The choice of world champions. Refined ergonomic shape and 8K wireless.", features: ["54g Weight", "35K Sensor", "8K Wireless"] },
  { id: 20, type: 'mouse', name: "Logitech PRO X 2 SUPERSTRIKE", brand: "Logitech", image: "/images/Logitech PRO X 2 SUPERSTRIKE.png", price: "$170", specs: "White/Black LIGHTSPEED", description: "Legendary performance meets the exclusive Superstrike design language.", features: ["LIGHTSPEED", "Hybrid Switches", "2K Polling"] },
  { id: 21, type: 'mouse', name: "ARYE RCC-1", brand: "ARYE", image: "/images/ARYE RCC-1.png", price: "$180", specs: "Arye Edition", description: "Niche boutique mouse for specialized competitive grips.", features: ["Exclusive Shape", "Pro Grade", "PAW3395"] },
  { id: 22, type: 'mouse', name: "Finalmouse ULX Prophecy", brand: "Finalmouse", image: "/images/Finalmouse ULX Prophecy.png", price: "$195", specs: "Tfue Classic", description: "Carbon fiber composite. The lightest production mouse ever created.", features: ["Carbon Fiber", "Tfue Edition", "37g Weight"] },
  { id: 23, type: 'mouse', name: "Pulsar X2N CrazyLight Mini", brand: "Pulsar", image: "/images/Pulsar X2N CrazyLight Mini.png", price: "$110", specs: "Ocean Edition", description: "Vibrant ocean aesthetic in a super-light mini symmetrical shell.", features: ["CrazyLight", "Mini Shape", "Blue Color"] },
  { id: 24, type: 'mouse', name: "G PRO X SUPERLIGHT 2 Compact", brand: "Logitech", image: "/images/Logitech G PRO X SUPERLIGHT 2 Compact.png", price: "$150", specs: "Black Hybrid", description: "The world's most popular mouse, made more compact for precision.", features: ["Compact", "Hybrid Clicks", "95hr Battery"] },
  { id: 25, type: 'mouse', name: "Teevolution Terra PRO", brand: "Teevolution", image: "/images/Teevolution Terra PRO.png", price: "$135", specs: "Inferno Orange, 8K", description: "Aggressive orange design with an included 8000Hz polling receiver.", features: ["8000Hz", "Inferno Orange", "PAW3395"] },
  { id: 26, type: 'mouse', name: "ATK Blazing Sky X1", brand: "ATK", image: "/images/ATK X1.png", price: "$125", specs: "X1 White", description: "High-end specs with a minimalist white professional aesthetic.", features: ["8K Ready", "PAW3395", "Ultra-Light"] },
  { id: 27, type: 'mouse', name: "Pwnage Symm 3", brand: "Pwnage", image: "/images/Pwnage Ultra Custom Pro Symm 3.png", price: "$115", specs: "Black Pro", description: "Perfectly balanced symmetrical weight for consistent aim tracking.", features: ["PAW3395", "Symmetrical", "Customizable"] },
  { id: 28, type: 'mouse', name: "VGN Dragonfly F2 Pro Max", brand: "VGN", image: "/images/VGN Dragonfly F2 Pro Max.png", price: "$95", specs: "Black High Precision", description: "The ultimate budget killer. Pro specs at an entry-level price point.", features: ["Budget Beast", "High Speed", "Lightweight"] },

  // --- КОВРИКИ ---
  { id: 29, type: 'pad', name: "Artisan FX Hien", brand: "Artisan", image: "/images/Artisan FX Hien.png", price: "$75", specs: "Navy Blue SOFT", description: "Legendary hybrid surface. Unaffected by humidity, perfect speed/control.", features: ["Hybrid", "Humidity Proof", "SOFT"] },
  { id: 30, type: 'pad', name: "Pulsar eS Saturn Pro", brand: "Pulsar", image: "/images/Pulsar eS Saturn Pro.png", price: "$65", specs: "Salmon Pink XXL", description: "Professional grade control pad with a stunning salmon finish.", features: ["1000x500mm", "XSOFT Base", "Control"] },
  { id: 31, type: 'pad', name: "Wallhack SP-005", brand: "Wallhack", image: "/images/Wallhack SP-005.png", price: "$125", specs: "Awakening Sora", description: "Aluminosilicate glass for the fastest glide.", features: ["Glass Pad", "Sora Art", "Ultra-Speed"] },
  { id: 32, type: 'pad', name: "VAXEE PD+ 140", brand: "VAXEE", image: "/images/VAXEE PD+ 140.png", price: "$55", specs: "Black Pro Cloth", description: "The choice of CS2 pros. Unbeatable consistency and stopping power.", features: ["Pro Choice", "Cloth Surface", "Stable"] },
  { id: 33, type: 'pad', name: "Wallhack CR-005", brand: "Wallhack", image: "/images/Wallhack CR-005.png", price: "$110", specs: "Black Performance", description: "The ultimate cloth performance pad for flick-heavy competitive games.", features: ["Speed Cloth", "Durable", "Anti-Slip"] },
  { id: 34, type: 'pad', name: "Artisan EDG Edition", brand: "Artisan", image: "/images/Artisan EDG Edition.png", price: "$90", specs: "Zmjjkk Zero XL", description: "Special Zero edition for EDG Zmjjkk. The king of control surfaces.", features: ["Zmjjkk Edition", "Zero XL", "XSOFT"] },
  { id: 35, type: 'pad', name: "D-GLOW WEI", brand: "D-GLOW", image: "/images/D-GLOW WEI.png", price: "$60", specs: "Black XL 490x420", description: "Boutique pad with a unique weave for specialized precision control.", features: ["Micro-weave", "Boutique", "XL size"] },
];

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('kb')
  const addItem = useCart((state) => state.addItem) // Подключаем функцию добавления

  const filteredItems = DATA.filter(item => item.type === activeTab)

  return (
    <div className="min-h-screen transition-colors duration-500 overflow-x-hidden bg-background text-foreground">
      <Header />
      
      {/* LEFTBAR */}
      <aside className="fixed left-0 top-20 h-[calc(100vh-5rem)] z-[60] w-20 hover:w-72 group/sidebar hidden md:flex flex-col items-start py-10 glass transition-all duration-500">
        <div className="flex flex-col gap-4 w-full px-3">
          {[
            { id: 'kb', icon: Keyboard, label: 'Клавиатуры' },
            { id: 'mouse', icon: MousePointer2, label: 'Мышки' },
            { id: 'pad', icon: Square, label: 'Коврики' }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)} 
              className={`flex items-center gap-6 w-full p-4 rounded-2xl transition-all duration-300 ${
                activeTab === tab.id 
                ? 'bg-blue-500 text-white shadow-xl shadow-blue-500/20' 
                : 'text-zinc-400 hover:text-blue-500 hover:bg-blue-500/5'
              }`}
            >
              <tab.icon size={26} className="shrink-0" />
              <span className="font-black text-[11px] uppercase tracking-[0.2em] opacity-0 group-hover/sidebar:opacity-100 transition-opacity whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="md:pl-20 max-w-[1400px] mx-auto px-8 pt-40 pb-40">
        <div className="space-y-64">
          {filteredItems.map((item, index) => (
            <ScrollReveal key={item.id}>
              <div 
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-24 group`}
              >
                {/* Image Section */}
                <div 
                  className="w-full md:w-1/2 relative cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="absolute inset-0 bg-blue-500/10 blur-[130px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                  <img src={item.image} alt={item.name} className="w-full h-auto object-contain relative z-10 transition-all duration-700 group-hover:scale-110 drop-shadow-2xl" />
                </div>
                
                {/* Info Section */}
                <div className="w-full md:w-1/2 text-left">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-[1px] w-12 bg-blue-500"></div>
                    <p className="text-blue-500 font-mono tracking-[0.4em] uppercase text-[10px] font-bold">{item.brand}</p>
                  </div>
                  <h2 
                    className="text-6xl md:text-8xl font-black mb-8 tracking-tighter italic uppercase leading-[0.8] group-hover:text-blue-500 transition-colors cursor-pointer"
                    onClick={() => setSelectedItem(item)}
                  >
                    {item.name}
                  </h2>
                  <p className="text-2xl opacity-40 font-light leading-relaxed mb-6">{item.specs}</p>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-3xl font-black">{item.price}</div>
                    <button 
                      onClick={() => addItem(item)}
                      className="p-4 rounded-full bg-foreground text-background hover:bg-blue-500 hover:text-white transition-all active:scale-90 shadow-lg"
                    >
                      <Plus size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </main>

      {/* RIGHTBAR (DRAWER) */}
      <div className={`fixed inset-0 z-[200] flex justify-end transition-all duration-700 ${selectedItem ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div 
          className={`absolute inset-0 bg-black/20 dark:bg-black/60 backdrop-blur-md transition-opacity duration-700 ${selectedItem ? 'opacity-100' : 'opacity-0'}`} 
          onClick={() => setSelectedItem(null)} 
        />
        
        <div className={`relative w-full md:w-[600px] h-full bg-background border-l border-white/5 p-12 md:p-20 overflow-y-auto transition-transform duration-700 ${selectedItem ? 'translate-x-0' : 'translate-x-full'}`}>
          {selectedItem && (
            <div className="flex flex-col min-h-full">
              <button onClick={() => setSelectedItem(null)} className="mb-12 self-start text-[11px] font-black tracking-[0.4em] text-zinc-400 hover:text-blue-500 flex items-center gap-3 transition-all">
                <X size={20} /> CLOSE
              </button>

              <div className="relative aspect-video mb-12 flex items-center justify-center glass rounded-[3rem] p-12">
                 <img src={selectedItem.image} className="relative z-10 w-full h-full object-contain drop-shadow-3xl transform hover:scale-105 transition-transform duration-1000" alt={selectedItem.name} />
              </div>

              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-3 text-blue-500 font-black text-[11px] uppercase tracking-[0.4em]">
                  <Zap size={18} fill="currentColor" /> {selectedItem.brand}
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.85]">{selectedItem.name}</h2>
                <div className="text-4xl font-black italic text-blue-500">{selectedItem.price}</div>
              </div>

              <div className="flex flex-wrap gap-3 mb-12">
                {selectedItem.features?.map((f: string) => (
                  <span key={f} className="px-5 py-2 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest glass text-zinc-500">
                    {f}
                  </span>
                ))}
              </div>

              <div className="space-y-8 flex-1">
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.3em] opacity-30 mb-4 font-black">Description</h4>
                  <p className="text-xl font-light leading-relaxed italic">{selectedItem.description}</p>
                </div>
                <div className="p-8 rounded-[2rem] bg-blue-500/5 border border-blue-500/10">
                  <h4 className="text-[11px] uppercase tracking-[0.3em] text-blue-500 mb-4 font-black">Technical Overview</h4>
                  <p className="text-lg opacity-80">{selectedItem.specs}</p>
                </div>
              </div>

              <button 
                onClick={() => {
                  addItem(selectedItem);
                  setSelectedItem(null);
                }}
                className="w-full mt-20 py-8 bg-blue-500 text-white font-black uppercase tracking-[0.3em] rounded-[2.5rem] text-xs hover:bg-blue-600 transition-all shadow-2xl active:scale-95"
              >
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}