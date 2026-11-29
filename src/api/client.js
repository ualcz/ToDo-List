// Endereço inicial da API. Se VITE_API_BASE_URL não estiver configurada,
// as chamadas usam /api no mesmo servidor do front-end.
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(
  /\/+$/,
  '',
)
// Nome usado para guardar e recuperar o token no localStorage do navegador.
const TOKEN_KEY = 'authToken'

// Representa um erro devolvido pela API e guarda detalhes úteis para a interface.
export class ApiError extends Error {
  // Mantém a mensagem normal do erro e também guarda o status e a resposta da API.
  constructor(message, status, data) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

// Salva o token recebido no login ou no cadastro para reutilizá-lo nas próximas chamadas.
export function setAuthToken(token) {
  window.localStorage.setItem(TOKEN_KEY, token)
}

// Apaga o token quando o usuário sair da conta.
export function clearAuthToken() {
  window.localStorage.removeItem(TOKEN_KEY)
}

// Lê o token salvo para que request possa autenticar uma chamada.
function getAuthToken() {
  return window.localStorage.getItem(TOKEN_KEY)
}

// Informa se existe uma sessão salva para manter a pessoa conectada ao recarregar.
export function hasAuthToken() {
  return Boolean(getAuthToken())
}

// Tenta encontrar uma mensagem útil no erro; se não houver, informa o código HTTP.
function getErrorMessage(data, status) {
  if (typeof data === 'string' && data) return data
  if (data && typeof data === 'object') {
    if (typeof data.detail === 'string') return data.detail
    if (typeof data.message === 'string') return data.message
  }
  return `A solicitação falhou (HTTP ${status}).`
}

// Envia uma chamada para a API e devolve os dados da resposta.
// "path" é o caminho do recurso, por exemplo "tasks/".
// As demais opções definem o método HTTP e o corpo enviado.
// "skipAuth" serve para login e cadastro, que ainda não têm token.
export async function request(path, { skipAuth = false, ...options } = {}) {
  // Prepara os cabeçalhos para receber JSON e, quando necessário, enviar JSON.
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.body !== undefined) {
    headers.set('Content-Type', 'application/json')
  }

  // Nas chamadas protegidas, envia o token salvo no cabeçalho Authorization.
  if (!skipAuth) {
    const token = getAuthToken()
    if (token) headers.set('Authorization', `Bearer ${token}`)
  }

  // Junta o endereço base, o caminho do recurso e as opções da chamada.
  const response = await fetch(
    `${API_BASE_URL}/${path.replace(/^\/+/, '')}`,
    {
      ...options,
      headers,
    },
  )

  // O status 204 significa sucesso sem conteúdo para devolver.
  if (response.status === 204) return null

  // Lê a resposta como texto e tenta convertê-la para JSON.
  const responseText = await response.text()
  let data = null
  if (responseText) {
    try {
      data = JSON.parse(responseText)
    } catch {
      data = responseText
    }
  }

  // Converte respostas de erro em ApiError, mantendo o status e os dados recebidos.
  if (!response.ok) {
    throw new ApiError(getErrorMessage(data, response.status), response.status, data)
  }

  return data
}

// Converte um objeto JavaScript para texto JSON, formato aceito pela API.
export function jsonBody(data) {
  return JSON.stringify(data)
}
