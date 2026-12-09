export type Car = {
  id: number
  brand: string
  model: string
  year: number
  price: number
  body: string
  engine: string
  transmission: string
  mileage: number
  color: string
}

export const cars: Car[] = [
  { id: 1, brand: 'Toyota', model: 'Camry', year: 2024, price: 17_500_000, body: 'Седан', engine: '2.5 л, 200 л.с.', transmission: 'Автомат', mileage: 0, color: '#1f3a5f' },
  { id: 2, brand: 'Hyundai', model: 'Tucson', year: 2023, price: 14_200_000, body: 'Кроссовер', engine: '2.0 л, 150 л.с.', transmission: 'Автомат', mileage: 18_000, color: '#8a8d91' },
  { id: 3, brand: 'Kia', model: 'K5', year: 2022, price: 11_900_000, body: 'Седан', engine: '2.0 л, 150 л.с.', transmission: 'Автомат', mileage: 42_000, color: '#b3261e' },
  { id: 4, brand: 'Chevrolet', model: 'Tahoe', year: 2023, price: 39_000_000, body: 'Внедорожник', engine: '5.3 л, 355 л.с.', transmission: 'Автомат', mileage: 25_000, color: '#202124' },
  { id: 5, brand: 'Lada', model: 'Vesta', year: 2024, price: 7_300_000, body: 'Седан', engine: '1.6 л, 106 л.с.', transmission: 'Механика', mileage: 0, color: '#e0e0e0' },
]

export const formatPrice = (n: number) => n.toLocaleString('ru-RU') + ' ₸'
