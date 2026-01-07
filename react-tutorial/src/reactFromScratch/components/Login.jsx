import React, { useState } from 'react'

function Login({setUser}) {
    const [username, setUsername] = useState();

    const handleSubmit = (e) => {
        e.preventDefault();
        setUser(username)
    }
  return (
        <form onSubmit={handleSubmit}>
        <input type="text" placeholder='enter your name' onChange={(e) => setUsername(e.target.value)}/>
        <button type="submit">Submit</button>
        </form>
  )
}

export default Login