import TodoList from '../components/TodoList.jsx'

function Home({ onEditTask }) {
  return (
    <main className="home-page">
      <section className="home-card" aria-labelledby="home-title">
      </section>
      <TodoList onEditTask={onEditTask} />
    </main>
  )
}

export default Home
