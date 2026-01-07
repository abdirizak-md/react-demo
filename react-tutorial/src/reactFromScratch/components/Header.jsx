import React from 'react'

function Header({user, setUser}) {
    
  return (
    <div className='flex'>
        <h1 className='text-2xl px-1'>Welcome {user}!</h1> 
        <button className='bg-gray-600 px-1 text-lg text-white cursor-pointer' onClick={() => setUser('')}>LogOut</button>
    </div>
  )
}

export default Header