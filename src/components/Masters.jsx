import { Star } from 'lucide-react'
import { useState } from 'react'

export default function Masters() {
  const masters = [
    {
      name: 'Женигул',
      profession: 'Парикмахер',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop'
    },
    {
      name: 'Диана',
      profession: 'Мастер маникюра',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    },
    {
      name: 'Мээрим',
      profession: 'Визажист',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop'
    },
    {
      name: 'Айзада',
      profession: 'Косметолог',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop'
    },
  ]

  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section className="py-20 px-4 bg-dark">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Наши <span className="text-gold">мастера</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {masters.map((master, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredId(idx)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden bg-gray-800 h-80">
                <img
                  src={master.image}
                  alt={master.name}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    hoveredId === idx ? 'scale-110' : 'scale-100'
                  }`}
                />
                
                {/* Overlay on hover */}
                <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 flex flex-col justify-end p-6 ${
                  hoveredId === idx ? 'opacity-100' : 'opacity-0'
                }`}>
                  <button className="w-full py-2 bg-gold text-dark font-bold rounded-lg hover:bg-yellow-400 transition-colors">
                    Выбрать
                  </button>
                </div>
              </div>

              {/* Master info */}
              <div className="p-6 bg-gradient-to-b from-gray-900 to-dark">
                <h3 className="text-xl font-bold text-white mb-2">{master.name}</h3>
                <p className="text-gold mb-4">{master.profession}</p>
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-gray-400">{master.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
