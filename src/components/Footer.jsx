import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black/80 border-t border-gold/20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gold mb-4">✨ Красота</h3>
            <p className="text-gray-400">
              Премиум салон красоты с лучшими мастерами города
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Контакты</h4>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-gold" />
                <a href="tel:+996312123456" className="hover:text-gold transition">
                  +996 (312) 12-34-56
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-gold" />
                <a href="mailto:info@krasota.kg" className="hover:text-gold transition">
                  info@krasota.kg
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-gold" />
                <span>Бишкек, ул. Молодая, 123</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Режим работы</h4>
            <div className="space-y-1 text-gray-400">
              <p>Пн-Пт: 09:00 - 21:00</p>
              <p>Сб-Вс: 10:00 - 20:00</p>
              <p className="text-gold font-semibold mt-2">24/7 онлайн запись</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8 text-center text-gray-500">
          <p>© 2024 Салон красоты "Красота". Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
