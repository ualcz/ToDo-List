import '../styles/TrashButton.css'

function TrashButton({ taskTitle, disabled, onClick }) {
  return (
    <button
      aria-label={`Excluir tarefa: ${taskTitle}`}
      className="todo-trash-button"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="20"
        viewBox="0 0 24 24"
        width="20"
      >
        <path
          d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </button>
  )
}

export default TrashButton
