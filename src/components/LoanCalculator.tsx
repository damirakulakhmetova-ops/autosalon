import { useState } from 'react'
import { type Car, formatPrice } from '../data/cars'

type Props = { cars: Car[] }

const TERMS = [12, 24, 36, 48, 60]
const ANNUAL_RATE = 0.19

/** Annuity car-loan calculator: pick a car, down payment and term. */
export function LoanCalculator({ cars }: Props) {
  const [carId, setCarId] = useState(cars[0].id)
  const [downPercent, setDownPercent] = useState(20)
  const [months, setMonths] = useState(36)

  const car = cars.find((c) => c.id === carId) ?? cars[0]
  const down = Math.round((car.price * downPercent) / 100)
  const loan = car.price - down
  const r = ANNUAL_RATE / 12
  const monthly = Math.round((loan * r) / (1 - (1 + r) ** -months))
  const overpay = monthly * months - loan

  return (
    <section className="loan" aria-labelledby="loan-title">
      <h2 id="loan-title">Кредитный калькулятор</h2>

      <label className="loan__field">
        Автомобиль
        <select value={carId} onChange={(e) => setCarId(Number(e.target.value))}>
          {cars.map((c) => (
            <option key={c.id} value={c.id}>
              {c.brand} {c.model} — {formatPrice(c.price)}
            </option>
          ))}
        </select>
      </label>

      <label className="loan__field">
        Первоначальный взнос: {downPercent}% ({formatPrice(down)})
        <input
          type="range"
          min={0}
          max={90}
          step={5}
          value={downPercent}
          onChange={(e) => setDownPercent(Number(e.target.value))}
        />
      </label>

      <div className="loan__field">
        Срок
        <div className="loan__terms">
          {TERMS.map((t) => (
            <button
              key={t}
              type="button"
              className={t === months ? 'is-active' : ''}
              aria-pressed={t === months}
              onClick={() => setMonths(t)}
            >
              {t} мес
            </button>
          ))}
        </div>
      </div>

      <div className="loan__result">
        <div>
          <span>Платёж в месяц</span>
          <strong>{formatPrice(monthly)}</strong>
        </div>
        <div>
          <span>Переплата</span>
          <strong>{formatPrice(overpay)}</strong>
        </div>
      </div>
      <p className="loan__note">Ставка {ANNUAL_RATE * 100}% годовых, расчёт примерный.</p>
    </section>
  )
}
