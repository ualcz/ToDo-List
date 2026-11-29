import { clearAuthToken, jsonBody, request, setAuthToken } from './client.js'

// Envia os dados para login ou cadastro e guarda o token devolvido pela API.
async function authenticate(path, credentials) {
  const result = await request(path, {
    method: 'POST',
    body: jsonBody(credentials),
    skipAuth: true,
  })

  if (result?.token) setAuthToken(result.token)
  return result
}

// Confere usuário e senha. Se estiverem corretos, a API devolve e salva um token.
export function login({ username, password }) {
  return authenticate('login/', { username, password })
}

// Cria uma conta e salva o token que a API devolve junto com a resposta.
export function register({ username, email, password }) {
  return authenticate('register/', { username, email, password })
}

// Encerra a sessão neste navegador removendo o token salvo.
export function logout() {
  clearAuthToken()
}
