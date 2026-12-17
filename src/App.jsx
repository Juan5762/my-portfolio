import './App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Food from './components/Food.jsx'
import Card from './components/Card.jsx'
import AboutMeCard from './components/AboutMeCard.jsx'
import InterestCard from './components/InterestCard.jsx'

function App() {
  return (
    <div>
      <Header />
      <main>
        <h1>My React Components</h1>
        <Food />
        <Food />
        <Card />
        <Card />
        <Card />
        <AboutMeCard />
        <InterestCard />
      </main>
      <Footer />
    </div>
  )
}

export default App