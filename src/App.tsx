import './App.css'
import { CarCard } from './components/CarCard'
import { LoanCalculator } from './components/LoanCalculator'
import { cars } from './data/cars'

function App() {
  return (
    <>
      <header className="header">
        <span className="header__logo">АвтоДрайв</span>
        <a className="header__phone" href="tel:+77270000000">+7 727 000 00 00</a>
      </header>

      <main className="main">
        <section className="hero">
          <h1>Автомобили в наличии</h1>
          <p>{cars.length} машин готовы к выдаче уже сегодня</p>
        </section>

        <div className="grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <LoanCalculator cars={cars} />
      </main>
    </>
  )
}

export default App
