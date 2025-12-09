import { useState } from 'react'
import './App.css'
 import Main from './comp/Main'
import Header from './comp/Header'
import { Route, Routes } from 'react-router-dom'
import Allcountries from './Pages/Allcountries'
import Asia from './Pages/Asia'
import Oceania from './Pages/Oceania'
import Africa from './Pages/Africa'
import Americas from './Pages/Americas'
import Europe from './Pages/Europe'
import Antarctic from './Pages/Antarctic'
import CountryDetails from './Pages/CountryDetails'
import Footer from './comp/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
        <main>
          <Routes>
            <Route path="/" element={<Allcountries />} />
            <Route path="/asia" element={<Asia />} />
            <Route path="/oceania" element={<Oceania />} />
            <Route path="/africa" element={<Africa />} />
            <Route path="/americas" element={<Americas />} />
            <Route path="/europe" element={<Europe />} />
            <Route path="/antarctic" element={<Antarctic />} />
            <Route path={`/country/:id`} element={<CountryDetails />} />
          </Routes>
        </main>
        <Footer />
     </>
  )
}

export default App
