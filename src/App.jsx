import { useState } from 'react'
import { hasAuthToken } from './api'
import EditTask from './pages/EditTask.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState(() =>
    hasAuthToken() ? 'home' : 'login',
  )
  const [selectedTaskId, setSelectedTaskId] = useState(null)

  // Guarda a tarefa escolhida e abre a tela de edição.
  function handleEditTask(taskId) {
    setSelectedTaskId(taskId)
    setCurrentPage('edit')
  }

  if (currentPage === 'edit') {
    return (
      <EditTask
        onCancel={() => setCurrentPage('home')}
        onSaved={() => setCurrentPage('home')}
        taskId={selectedTaskId}
      />
    )
  }

  if (currentPage === 'home') {
    return <Home onEditTask={handleEditTask} />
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
