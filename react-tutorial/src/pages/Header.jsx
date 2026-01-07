import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='bg-gray-800 text-white justify-around flex py-2'>
        <div className='text-2xl font-bold'><Link to='/'>WebApp</Link></div>
        <div className=''>
            <Link to='/' className='px-2'>Counter App</Link>
            <Link to='/todo-app' className='px-2'>Todo App</Link>
            <Link to='/calculator-app' className='px-2'>Calculator App</Link>
            <Link to='/post' className='px-2'>Post</Link>
            <Link to='/sign-in' className='px-2'>Sign In</Link>
            <Link to='/sign-up' className='px-2'>Sign Up</Link>
            <Link to='/color-picker' className='px-2'>Color Picker</Link>
            <Link to='/forms' className='px-2'>Forms</Link>
            <Link to='/weather-app' className='px-2'>Weather App</Link>
            <Link to='/hooks' className='px-2'>Hooks</Link>
            <Link to='/theme-data' className='px-2'>ThemeData</Link>
            <Link to='/posts' className='px-2'>Posts</Link>
        </div>
    </div>
  )
}

export default Header