import { useMemo, useState, type FormEvent } from 'react'
import { barbers, formatPrice, services } from '../data'

const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' })
const dayMonth = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' })
const longDate = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
const slots = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']

// Próximos cinco dias de funcionamento (terça a sábado).
function openDays(count = 5) {
  const days: Date[] = []
  const cursor = new Date()
  cursor.setHours(12, 0, 0, 0)
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1)
    const day = cursor.getDay()
    if (day >= 2 && day <= 6) days.push(new Date(cursor))
  }
  return days
}

// Ocupação fictícia, estável para o mesmo dia e barbeiro.
function isTaken(date: Date, slot: string, barber: string) {
  const seed = date.getDate() * 7 + slots.indexOf(slot) * 3 + barber.length
  return seed % 4 === 0
}

const clean = (text: string) => text.replace('.', '')

export function BookingForm() {
  const days = useMemo(() => openDays(), [])
  const [serviceId, setServiceId] = useState(services[0].id)
  const [barberId, setBarberId] = useState('qualquer')
  const [dayIndex, setDayIndex] = useState(0)
  const [slot, setSlot] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const service = services.find((item) => item.id === serviceId)!
  const barber = barbers.find((item) => item.id === barberId)
  const day = days[dayIndex]

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!slot) {
      setError('Escolha um horário livre para continuar.')
      return
    }
    setError('')
    setConfirmed(true)
  }

  if (confirmed && slot) {
    return (
      <div className="booking-done" role="status">
        <p className="label">Reserva de demonstração</p>
        <p className="booking-done-title">
          {service.name}, {longDate.format(day)}, às {slot.replace(':00', 'h')}
          {barber ? ` com ${barber.name}` : ''}.
        </p>
        <p className="booking-done-note">Nada foi enviado: esta é uma vitrine fictícia. Numa casa de verdade, a confirmação chegaria por mensagem.</p>
        <button type="button" className="text-link" onClick={() => setConfirmed(false)}>
          Alterar reserva
        </button>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={submit} noValidate>
      <fieldset>
        <legend className="label">Serviço</legend>
        <div className="choice-list">
          {services.map((item) => (
            <label className="choice choice-row" key={item.id}>
              <input type="radio" name="service" value={item.id} checked={serviceId === item.id} onChange={() => setServiceId(item.id)} />
              <span>{item.name}</span>
              <span className="choice-meta">{item.duration} · {formatPrice(item.price)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="label">Barbeiro</legend>
        <div className="choice-chips">
          {[{ id: 'qualquer', name: 'Sem preferência' }, ...barbers].map((item) => (
            <label className="choice chip" key={item.id}>
              <input type="radio" name="barber" value={item.id} checked={barberId === item.id} onChange={() => { setBarberId(item.id); setSlot(null) }} />
              <span>{item.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="label">Dia</legend>
        <div className="choice-chips day-chips">
          {days.map((date, index) => (
            <label className="choice chip day-chip" key={date.toISOString()}>
              <input type="radio" name="day" value={index} checked={dayIndex === index} onChange={() => { setDayIndex(index); setSlot(null) }} />
              <span>
                <b>{clean(weekday.format(date))}</b> {dayMonth.format(date)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset aria-describedby={error ? 'booking-error' : undefined}>
        <legend className="label">Horário</legend>
        <div className="choice-chips slot-chips">
          {slots.map((time) => {
            const taken = isTaken(day, time, barberId)
            return (
              <label className="choice chip slot-chip" key={time}>
                <input
                  type="radio"
                  name="slot"
                  value={time}
                  disabled={taken}
                  checked={slot === time}
                  onChange={() => { setSlot(time); setError('') }}
                />
                <span>
                  {time}
                  {taken && <span className="sr-only"> (ocupado)</span>}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="booking-submit">
        <p className="booking-summary" aria-live="polite">
          {slot ? `${service.name} · ${clean(weekday.format(day))} ${dayMonth.format(day)}, ${slot} · ${formatPrice(service.price)}` : 'Horários riscados já estão ocupados.'}
        </p>
        {error && <p className="booking-error" id="booking-error" role="alert">{error}</p>}
        <button className="button button-light" type="submit">
          Reservar horário
        </button>
      </div>
    </form>
  )
}
