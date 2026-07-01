import React from 'react'
import Homepage from './pages/HomePage'
import About from './components/About'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import DetailPage from './pages/DetailPage'
import AdminPage from './pages/AdminPage'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/about' element={<About />} />
        <Route path='/detail/:id' element={<DetailPage />} />
        <Route path='/admin' element={<AdminPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
