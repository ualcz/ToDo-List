import { useState } from 'react'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState('login')

  if (currentPage === 'home') {
    return <Home />
  }

  if (currentPage === 'register') {
    return <Register onBackToLogin={() => setCurrentPage('login')} />
  }

  return (
    <Login
      onCreateAccount={() => setCurrentPage('register')}
      onLoginSuccess={() => setCurrentPage('home')}
    />
  )
}

export default App
