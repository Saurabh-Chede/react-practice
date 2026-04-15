
function Home({setIsLoggedIn}) {
  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={() => setIsLoggedIn(false)}>
        Logout
      </button>
    </div>
  )
}

export default Home