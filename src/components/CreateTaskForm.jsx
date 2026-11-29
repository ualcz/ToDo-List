import { useState } from 'react'
import '../styles/CreateTaskForm.css'

function CreateTaskForm({ onCreate, isSaving }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  // Envia o título e a descrição para o componente que conversa com a API.
  async function handleSubmit(event) {
    event.preventDefault()
    const wasCreated = await onCreate(title.trim(), description.trim())

    if (wasCreated) {
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="task-title">Tarefa</label>
      <input
        id="task-title"
        onChange={(event) => setTitle(event.target.value)}
        placeholder="O que você precisa fazer?"
        required
        value={title}
      />

      <label htmlFor="task-description">Descrição (opcional)</label>
      <textarea
        id="task-description"
        onChange={(event) => setDescription(event.target.value)}
        rows="3"
        value={description}
      />

      <button disabled={isSaving} type="submit">
        {isSaving ? 'Salvando...' : 'Adicionar tarefa'}
      </button>
    </form>
  )
}

export default CreateTaskForm
