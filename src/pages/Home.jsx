import TodoList from '../components/TodoList.jsx'

function Home() {
  return (
    <main className="home-page">
      <section className="home-card" aria-labelledby="home-title">
      </section>
      <TodoList />
    </main>
  )
}

export default Home
