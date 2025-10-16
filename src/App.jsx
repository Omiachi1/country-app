import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Footer from './components/Footer'
import Countries from './pages/Countries'
import CountryDetails from './pages/CountryDetails'


function App() {
  return (
    <div className='md:mx-[7%] mx-6'>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/countries" element={<Countries />} />
        <Route path='/countries/:name' element={<CountryDetails />}/>
      </Routes>
      
      <Footer />
    </div>
    
  )
}

export default App
