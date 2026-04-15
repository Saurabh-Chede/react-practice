
function Login({setIsLoggedIn}) {
    const handleLogin = ()=>{
        setIsLoggedIn(true)

    }

  return (
    <div>
         <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login