import { useEffect, useState } from 'react'
import { ApiError, getTask, updateTask } from '../api'
import '../styles/EditTask.css'

function getErrorMessage(error) {
  if (error instanceof ApiError) return error.message
  return 'Não foi possível conectar à API. Tente novamente.'
}

function EditTask({ taskId, onCancel, onSaved }) {
  const [task, setTask] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  // Busca os dados atuais da tarefa para preencher o formulário.
  useEffect(() => {
    async function loadTask() {
      try {
        const result = await getTask(taskId)
        setTask(result)
        setTitle(result.title)
        setDescription(result.description || '')
      } catch (requestError) {
        setError(getErrorMessage(requestError))
      } finally {
        setIsLoading(false)
      }
    }

    loadTask()
  }, [taskId])

  // Salva os novos dados e volta para a lista de tarefas.
  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSaving(true)

    try {
      await updateTask(taskId, {
        title: title.trim(),
        description: description.trim(),
        done: task.done,
      })
      onSaved()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <main className="edit-task-page">
      <section className="edit-task-card" aria-labelledby="edit-task-title">
        <h1 id="edit-task-title">Editar tarefa</h1>

        {isLoading ? (
          <p>Carregando tarefa...</p>
        ) : task ? (
          <form className="edit-task-form" onSubmit={handleSubmit}>
            <label htmlFor="edit-task-name">Título</label>
            <input
              id="edit-task-name"
              onChange={(event) => setTitle(event.target.value)}
              required
              value={title}
            />

            <label htmlFor="edit-task-description">Descrição</label>
            <textarea
              id="edit-task-description"
              onChange={(event) => setDescription(event.target.value)}
              rows="4"
              value={description}
            />

            {error && (
              <p className="edit-task-error" role="alert">
                {error}
              </p>
            )}

            <div className="edit-task-actions">
              <button
                className="edit-task-save"
                disabled={isSaving}
                type="submit"
              >
                {isSaving ? 'Salvando...' : 'Salvar'}
              </button>
              <button
                className="edit-task-cancel"
                onClick={onCancel}
                type="button"
              >
                Cancelar
              </button>
            </div>
          </form>
        ) : (
          <>
            <p className="edit-task-error" role="alert">
              {error}
            </p>
            <button
              className="edit-task-cancel"
              onClick={onCancel}
              type="button"
            >
              Voltar
            </button>
          </>
        )}
      </section>
    </main>
  )
}

export default EditTask
