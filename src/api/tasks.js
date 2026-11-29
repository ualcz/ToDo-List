import { jsonBody, request } from './client.js'

const TASKS_PATH = 'tasks/'

// Monta o caminho de uma tarefa específica, como "tasks/3/".
function taskPath(id) {
  return `${TASKS_PATH}${encodeURIComponent(id)}/`
}

// Busca a lista de tarefas da conta autenticada.
export function getTasks() {
  return request(TASKS_PATH)
}

// Busca os dados de uma única tarefa pelo identificador.
export function getTask(id) {
  return request(taskPath(id))
}

// Cria uma tarefa. O objeto deve conter os dados aceitos pela API.
export function createTask(task) {
  return request(TASKS_PATH, {
    method: 'POST',
    body: jsonBody(task),
  })
}

// Substitui todos os dados de uma tarefa (requisição PUT).
export function updateTask(id, task) {
  return request(taskPath(id), {
    method: 'PUT',
    body: jsonBody(task),
  })
}

// Altera somente os campos enviados (requisição PATCH).
export function patchTask(id, changes) {
  return request(taskPath(id), {
    method: 'PATCH',
    body: jsonBody(changes),
  })
}

// Apaga uma tarefa pelo identificador.
export function deleteTask(id) {
  return request(taskPath(id), { method: 'DELETE' })
}
