import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='flex justify-around items-center bg-amber-100 p-4'>
        <div className='text-4xl font-black'>Logo</div>
        <div className='flex justify-between'>
            <ul>
                <Link className='text-2xl mr-2' to={'/couter-app'}>CounterApp</Link>
                {/* <Link className='text-2xl mr-2' to={'/todo-app'}>TodoApp</Link> */}
                <Link className='text-2xl mr-2' to={'/addto-cart'}>AddToCart</Link>
                <Link className='text-2xl mr-2' to={'/weather-app'}>WeatherApp</Link>
                <Link className='text-2xl mr-2' to={'/signin'}>Signin</Link>
                <Link className='text-2xl mr-2' to={'/dashboard'}>Dashboard</Link>
                <Link className='text-2xl mr-2' to={'/pricing'}>pricing</Link>
                <Link className='text-2xl mr-2' to={'/card'}>Card</Link>
            </ul>
        </div>
    </div>
  )
}

export default Header