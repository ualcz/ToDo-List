// Reúne as funções públicas para que possam ser importadas deste arquivo.
export { ApiError } from './client.js'
export { login, logout, register } from './auth.js'
export {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  patchTask,
  updateTask,
} from './tasks.js'
