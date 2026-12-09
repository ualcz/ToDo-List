import TrashButton from './TrashButton.jsx'
import EditButton from './EditButton.jsx'
import '../styles/TaskList.css'

function TaskList({
  isLoading,
  onDeleteTask,
  onEditTask,
  onToggleTask,
  pendingTaskId,
  tasks,
}) {
  if (isLoading) {
    return <p className="todo-message">Carregando tarefas...</p>
  }

  if (tasks.length === 0) {
    return <p className="todo-message">Você ainda não tem tarefas.</p>
  }

  return (
    <ul className="todo-items">
      {tasks.map((task) => (
        <li
          className={`todo-item${task.done ? ' todo-item-completed' : ''}`}
          key={task.id}
        >
          <label className="todo-complete-control">
            <input
              aria-label={
                task.done
                  ? `Marcar como não concluída: ${task.title}`
                  : `Marcar como concluída: ${task.title}`
              }
              checked={Boolean(task.done)}
              disabled={pendingTaskId === task.id}
              onChange={(event) => onToggleTask(task.id, event.target.checked)}
              type="checkbox"
            />
            <span>{task.done ? 'Concluída' : 'Concluir'}</span>
          </label>
          <TrashButton
            disabled={pendingTaskId === task.id}
            onClick={() => onDeleteTask(task.id)}
            taskTitle={task.title}
          />
          <EditButton
            onClick={() => onEditTask(task.id)}
            taskTitle={task.title}
          />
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
