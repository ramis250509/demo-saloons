import { Star, Users, User, Clock } from 'lucide-react'

export default function Stats() {
  const stats = [
    { icon: Star, value: '4.9', label: 'Рейтинг' },
    { icon: Users, value: '5000+', label: 'Довольных клиентов' },
    { icon: User, value: '12', label: 'Мастеров' },
    { icon: Clock, value: '24/7', label: 'Онлайн запись' },
  ]

  return (
    <section className="py-20 px-4 bg-dark">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div 
                key={idx} 
                className="text-center p-8 rounded-lg bg-gradient-to-br from-gold/10 to-transparent border border-gold/20 hover:border-gold/50 transition-all duration-300 transform hover:scale-105"
              >
                <Icon className="text-gold mx-auto mb-4" size={40} />
                <h3 className="text-4xl font-bold text-gold mb-2">{stat.value}</h3>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
