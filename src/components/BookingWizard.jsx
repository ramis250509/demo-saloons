import { useState } from 'react'
import { ChevronRight, Check } from 'lucide-react'

const initialWizardData = {
  service: null,
  master: null,
  date: null,
  time: null,
  phone: '',
  name: '',
  wishes: ''
}

export default function BookingWizard() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState(initialWizardData)
  const [submitted, setSubmitted] = useState(false)

  const services = [
    { id: 1, name: '💅 Маникюр' },
    { id: 2, name: '✂️ Стрижка' },
    { id: 3, name: '💄 Макияж' },
    { id: 4, name: '✨ Эпиляция' },
  ]

  const masters = [
    { id: 1, name: '👩 Женигул', profession: 'Парикмахер' },
    { id: 2, name: '👩 Диана', profession: 'Мастер маникюра' },
    { id: 3, name: '👩 Мээрим', profession: 'Визажист' },
  ]

  const availableTimes = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00']

  const nextStep = () => {
    if (step < 5) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    setSubmitted(true)
    setTimeout(() => {
      setStep(1)
      setData(initialWizardData)
      setSubmitted(false)
    }, 3000)
  }

  if (submitted) {
    return (
      <section id="booking" className="py-20 px-4 bg-dark">
        <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-96">
          <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mb-6 animate-pulse">
            <Check size={56} className="text-dark" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 text-center">Спасибо!</h2>
          <p className="text-xl text-gray-400 text-center">
            Ваша запись успешно создана.
            <br />Мы свяжемся с вами в ближайшее время.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="py-20 px-4 bg-dark">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-white mb-4">
          Запишитесь <span className="text-gold">онлайн</span>
        </h2>
        <p className="text-center text-gray-400 mb-12">
          Пошагово. За 1 минуту. Без формы.
        </p>

        {/* Progress bar */}
        <div className="flex gap-2 mb-12">
          {[1, 2, 3, 4, 5].map(i => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                i <= step ? 'bg-gold' : 'bg-gray-700'
              }`}
            />
          ))}
        </div>

        {/* Wizard content */}
        <div className="bg-gray-900/50 rounded-2xl p-8 border border-gold/20 min-h-96 flex flex-col justify-between">
          
          {/* Step 1: Service */}
          {step === 1 && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Что вас интересует?</h3>
              <div className="space-y-4">
                {services.map(service => (
                  <button
                    key={service.id}
                    onClick={() => setData({ ...data, service: service.name })}
                    className={`w-full p-6 rounded-xl text-left font-semibold text-lg transition-all duration-300 border-2 ${
                      data.service === service.name
                        ? 'bg-gold text-dark border-gold'
                        : 'bg-gray-800 text-white border-gray-600 hover:border-gold'
                    }`}
                  >
                    {service.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Master */}
          {step === 2 && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Выберите мастера</h3>
              <div className="space-y-4">
                {masters.map(master => (
                  <div
                    key={master.id}
                    onClick={() => setData({ ...data, master: master.name })}
                    className={`p-6 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                      data.master === master.name
                        ? 'bg-gold text-dark border-gold'
                        : 'bg-gray-800 text-white border-gray-600 hover:border-gold'
                    }`}
                  >
                    <h4 className="font-bold text-lg">{master.name}</h4>
                    <p className="text-sm opacity-75">{master.profession}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Date */}
          {step === 3 && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Выберите дату</h3>
              <div className="bg-gray-800 rounded-xl p-6">
                <input
                  type="date"
                  value={data.date || ''}
                  onChange={(e) => setData({ ...data, date: e.target.value })}
                  className="w-full p-4 rounded-lg bg-dark text-white border border-gold/30 focus:border-gold outline-none text-lg"
                />
              </div>
              {data.date && (
                <p className="text-gold mt-4 text-center font-semibold">
                  Выбрана дата: {new Date(data.date).toLocaleDateString('ru-RU')}
                </p>
              )}
            </div>
          )}

          {/* Step 4: Time */}
          {step === 4 && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Выберите время</h3>
              <div className="grid grid-cols-3 gap-3">
                {availableTimes.map(time => (
                  <button
                    key={time}
                    onClick={() => setData({ ...data, time })}
                    className={`p-4 rounded-lg font-bold text-lg transition-all duration-300 border-2 ${
                      data.time === time
                        ? 'bg-gold text-dark border-gold'
                        : 'bg-gray-800 text-white border-gray-600 hover:border-gold'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Confirmation */}
          {step === 5 && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Подтверждение записи</h3>
              <div className="bg-gray-800 rounded-xl p-6 space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Услуга:</span>
                  <span className="text-gold font-semibold">{data.service}</span>
                </div>
                <div className="h-px bg-gray-600"></div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Мастер:</span>
                  <span className="text-gold font-semibold">{data.master}</span>
                </div>
                <div className="h-px bg-gray-600"></div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Дата:</span>
                  <span className="text-gold font-semibold">
                    {data.date ? new Date(data.date).toLocaleDateString('ru-RU') : '-'}
                  </span>
                </div>
                <div className="h-px bg-gray-600"></div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Время:</span>
                  <span className="text-gold font-semibold">{data.time}</span>
                </div>
              </div>

              {/* User contact form */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Ваше имя</label>
                  <input
                    type="text"
                    placeholder="Введите ваше имя"
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                    className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gold/30 focus:border-gold outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Номер телефона</label>
                  <input
                    type="tel"
                    placeholder="+996 (___) ___-__-__"
                    value={data.phone}
                    onChange={(e) => setData({ ...data, phone: e.target.value })}
                    className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gold/30 focus:border-gold outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Ваши пожелания (опционально)</label>
                  <textarea
                    placeholder="Например: люблю активный шейпинг, короче волос, и т.д."
                    value={data.wishes}
                    onChange={(e) => setData({ ...data, wishes: e.target.value })}
                    className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gold/30 focus:border-gold outline-none transition-all resize-none h-20"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={prevStep}
                className="flex-1 py-3 px-6 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition-all duration-300"
              >
                ← Назад
              </button>
            )}
            {step < 5 && (
              <button
                onClick={nextStep}
                disabled={
                  (step === 1 && !data.service) ||
                  (step === 2 && !data.master) ||
                  (step === 3 && !data.date) ||
                  (step === 4 && !data.time)
                }
                className="flex-1 py-3 px-6 bg-gold hover:bg-yellow-400 disabled:bg-gray-500 text-dark font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                Далее <ChevronRight size={20} />
              </button>
            )}
            {step === 5 && (
              <button
                onClick={handleSubmit}
                disabled={!data.name || !data.phone}
                className="flex-1 py-3 px-6 bg-gold hover:bg-yellow-400 disabled:bg-gray-500 text-dark font-bold rounded-lg transition-all duration-300"
              >
                ✓ Подтвердить запись
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
