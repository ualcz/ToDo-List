import { useState } from 'react'
import { ApiError, login } from '../api'
import '../styles/Auth.css'

function Login({ onCreateAccount, onLoginSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Envia usuário e senha para a API e mostra o resultado do login.
  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login({ username, password })
      onLoginSuccess()
    } catch (requestError) {
      if (requestError instanceof ApiError) {
        setError(requestError.message)
      } else {
        setError('Não foi possível conectar à API. Tente novamente.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <h1 id="login-title">Minhas tarefas</h1>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="username">Usuário</label>
          <input
            autoComplete="username"
            id="username"
            onChange={(event) => setUsername(event.target.value)}
            required
            type="text"
            value={username}
          />

          <label htmlFor="password">Senha</label>
          <input
            autoComplete="current-password"
            id="password"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button className="login-button" disabled={isLoading} type="submit">
            Entrar
          </button>
          <p className="auth-switch">
            Ainda não tem uma conta?{' '}
            <button
              className="auth-link"
              onClick={onCreateAccount}
              type="button"
            >
              Criar conta
            </button>
          </p>
        </form>
      </section>
    </main>
  )
}

export default Login
