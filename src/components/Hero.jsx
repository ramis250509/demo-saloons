import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const scrollToBooking = () => {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen bg-cover bg-center overflow-hidden" 
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1522335789052-4e4018c1b21f?w=1200&h=800&fit=crop)',
        backgroundAttachment: 'fixed'
      }}>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 backdrop-blur-md">
        <h1 className="text-2xl font-bold text-gold">✨ Красота</h1>
        <button 
          onClick={scrollToBooking}
          className="px-6 py-2 bg-gold text-dark font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300"
        >
          Записаться
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-6xl font-bold text-white mb-4 animate-fade-in">
          Красота начинается с<br />заботы о себе
        </h2>
        
        <p className="text-xl text-gray-200 mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Онлайн запись за 1 минуту
        </p>

        <button 
          onClick={scrollToBooking}
          className="px-8 py-4 bg-gold text-dark text-lg font-bold rounded-lg hover:bg-yellow-400 transform hover:scale-105 transition-all duration-300 animate-slide-up"
          style={{ animationDelay: '0.4s' }}
        >
          Записаться онлайн
        </button>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-gold" size={32} />
        </div>
      </div>
    </section>
  )
}
