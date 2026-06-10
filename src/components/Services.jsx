import {
  Pipette,
  Scissors,
  Sparkles,
  Zap,
  Brush,
  Footprints
} from 'lucide-react'

export default function Services() {
  const services = [
    { icon: Pipette, name: 'Маникюр', color: 'from-pink-500' },
    { icon: Scissors, name: 'Стрижка', color: 'from-purple-500' },
    { icon: Brush, name: 'Окрашивание', color: 'from-amber-500' },
    { icon: Sparkles, name: 'Макияж', color: 'from-rose-500' },
    { icon: Zap, name: 'Эпиляция', color: 'from-cyan-500' },
    { icon: Footprints, name: 'Педикюр', color: 'from-green-500' },
  ]

  return (
    <section className="py-20 px-4 bg-black/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Наши <span className="text-gold">услуги</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className={`p-8 rounded-xl bg-gradient-to-br ${service.color} to-dark border border-gold/20 hover:border-gold/50 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer group`}
              >
                <Icon className="text-gold mb-4 group-hover:scale-125 transition-transform" size={40} />
                <h3 className="text-2xl font-bold text-white">{service.name}</h3>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
