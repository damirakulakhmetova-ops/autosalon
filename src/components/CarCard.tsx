import { type Car, formatPrice } from '../data/cars'
import { CarImage } from './CarImage'

type Props = { car: Car }

export function CarCard({ car }: Props) {
  const name = `${car.brand} ${car.model}`
  return (
    <article className="card">
      <div className="card__image">
        <CarImage color={car.color} label={name} />
        {car.mileage === 0 && <span className="badge">Новый</span>}
      </div>
      <div className="card__body">
        <h2 className="card__title">
          {name} <span className="card__year">{car.year}</span>
        </h2>
        <ul className="specs">
          <li>{car.body}</li>
          <li>{car.engine}</li>
          <li>{car.transmission}</li>
          <li>{car.mileage === 0 ? 'Без пробега' : `${car.mileage.toLocaleString('ru-RU')} км`}</li>
        </ul>
        <p className="card__price">{formatPrice(car.price)}</p>
      </div>
    </article>
  )
}
