function TaskList({ isLoading, tasks }) {
  if (isLoading) {
    return <p className="todo-message">Carregando tarefas...</p>
  }

  if (tasks.length === 0) {
    return <p className="todo-message">Você ainda não tem tarefas.</p>
  }

  return (
    <ul className="todo-items">
      {tasks.map((task) => (
        <li className="todo-item" key={task.id}>
          <h3 className="todo-task-title">{task.title}</h3>
          {task.description && (
            <p className="todo-task-description">{task.description}</p>
          )}
        </li>
      ))}
    </ul>
  )
}

export default TaskList
