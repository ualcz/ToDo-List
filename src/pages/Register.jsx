import { useState } from 'react'
import { ApiError, register } from '../api'
import '../styles/Auth.css'

function Register({ onBackToLogin }) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Envia os dados do formulário e mostra o resultado do cadastro.
  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const result = await register({ username, email, password })
      setUser(result.user)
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
      <section className="login-card" aria-labelledby="register-title">
        <h1 id="register-title">Criar conta</h1>

        {user ? (
          <div className="login-success" role="status">
            <button
              className="login-button"
              onClick={onBackToLogin}
              type="button"
            >
              Voltar para o login
            </button>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="register-username">Usuário</label>
            <input
              autoComplete="username"
              id="register-username"
              onChange={(event) => setUsername(event.target.value)}
              required
              type="text"
              value={username}
            />

            <label htmlFor="register-email">E-mail</label>
            <input
              autoComplete="email"
              id="register-email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />

            <label htmlFor="register-password">Senha</label>
            <input
              autoComplete="new-password"
              id="register-password"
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
              {isLoading ? 'Criando conta...' : 'Criar conta'}
            </button>

            <p className="auth-switch">
              Já tem uma conta?{' '}
              <button
                className="auth-link"
                onClick={onBackToLogin}
                type="button"
              >
                Entrar
              </button>
            </p>
          </form>
        )}
      </section>
    </main>
  )
}

export default Register
