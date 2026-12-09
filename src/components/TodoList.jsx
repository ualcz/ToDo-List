import { useEffect, useState } from 'react'
import { ApiError, createTask, deleteTask, getTasks, patchTask } from '../api'
import CreateTaskForm from './CreateTaskForm.jsx'
import TaskList from './TaskList.jsx'
import '../styles/TodoList.css'

function getErrorMessage(error) {
  if (error instanceof ApiError) return error.message
  return 'Não foi possível conectar à API. Tente novamente.'
}

function TodoList({ onEditTask }) {
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [pendingTaskId, setPendingTaskId] = useState(null)

  // Carrega as tarefas do usuário quando a lista aparece na tela.
  useEffect(() => {
    async function loadTasks() {
      try {
        const result = await getTasks()
        setTasks(result)
      } catch (requestError) {
        setError(getErrorMessage(requestError))
      } finally {
        setIsLoading(false)
      }
    }

    loadTasks()
  }, [])

  // Cria a tarefa e informa ao formulário se ela foi salva.
  async function handleCreateTask(title, description) {
    setError('')
    setIsSaving(true)

    try {
      const newTask = await createTask({
        title: title.trim(),
        description: description.trim(),
        done: false,
      })

      setTasks((currentTasks) => [newTask, ...currentTasks])
      return true
    } catch (requestError) {
      setError(getErrorMessage(requestError))
      return false
    } finally {
      setIsSaving(false)
    }
  }

  // Apaga a tarefa na API e remove o card da lista quando a operação dá certo.
  async function handleDeleteTask(taskId) {
    setError('')
    setPendingTaskId(taskId)

    try {
      await deleteTask(taskId)
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== taskId),
      )
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setPendingTaskId(null)
    }
  }

  // Marca ou desmarca a tarefa como concluída sem alterar os outros dados.
  async function handleToggleTask(taskId, done) {
    setError('')
    setPendingTaskId(taskId)

    try {
      const updatedTask = await patchTask(taskId, { done })
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === taskId
            ? { ...task, ...(updatedTask || {}), done }
            : task,
        ),
      )
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setPendingTaskId(null)
    }
  }

  return (
    <div className="todo-layout">
      <section className="todo-create-card" aria-labelledby="create-task-title">
        <h2 id="create-task-title">Criar tarefa</h2>
        <CreateTaskForm onCreate={handleCreateTask} isSaving={isSaving} />
      </section>

      <section className="todo-tasks-panel" aria-labelledby="todo-list-title">
        {error && (
          <p className="todo-error" role="alert">
            {error}
          </p>
        )}

        <TaskList
          isLoading={isLoading}
          onDeleteTask={handleDeleteTask}
          onEditTask={onEditTask}
          onToggleTask={handleToggleTask}
          pendingTaskId={pendingTaskId}
          tasks={tasks}
        />
      </section>
    </div>
  )
}

export default TodoList
