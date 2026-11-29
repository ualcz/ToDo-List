import TrashButton from './TrashButton.jsx'
import EditButton from './EditButton.jsx'
import '../styles/TaskList.css'

function TaskList({
  isLoading,
  onDeleteTask,
  onEditTask,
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
        <li className="todo-item" key={task.id}>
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
