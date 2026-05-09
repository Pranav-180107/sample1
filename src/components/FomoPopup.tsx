import { useState, useEffect } from 'react'
import './FomoPopup.css'

const notifications = [
  { name: 'Kavitha M.', area: 'Velachery', action: 'booked a HydraFacial', time: '8 minutes ago' },
  { name: 'Arjun R.', area: 'Anna Nagar', action: 'scheduled PRP consultation', time: '12 minutes ago' },
  { name: 'Deepika S.', area: 'T. Nagar', action: 'joined Platinum Glow', time: '23 minutes ago' },
  { name: 'Ravi K.', area: 'Porur', action: 'booked FUE consultation', time: '5 minutes ago' },
  { name: 'Priya A.', area: 'Adyar', action: 'completed Laser treatment', time: '2 minutes ago' },
  { name: 'Sruthi P.', area: 'Mylapore', action: 'booked Botox session', time: '15 minutes ago' },
]

export default function FomoPopup() {
  const [current, setCurrent] = useState<number | null>(null)

  useEffect(() => {
    const show = (index: number) => {
      setCurrent(index)
      setTimeout(() => setCurrent(null), 4000)
    }

    let i = 0
    const initialDelay = setTimeout(() => {
      show(i++)
      const interval = setInterval(() => {
        if (i < notifications.length) {
          show(i++)
        } else {
          clearInterval(interval)
        }
      }, 8000)
    }, 12000)

    return () => clearTimeout(initialDelay)
  }, [])

  if (current === null) return null

  const notif = notifications[current]

  return (
    <div className="fomo-popup">
      <div className="fomo-popup__avatar">👤</div>
      <div className="fomo-popup__content">
        <p className="fomo-popup__name"><strong>{notif.name}</strong> from {notif.area}</p>
        <p className="fomo-popup__action">{notif.action}</p>
        <p className="fomo-popup__time">🕐 {notif.time}</p>
      </div>
    </div>
  )
}
