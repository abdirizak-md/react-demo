import { useState } from 'react';
import { Link } from 'react-router-dom';

function SignIn() {
    const [show, setShow] = useState('itus');

    const [password, setPassword] = useState('password');

    const [passwords, setPasswords] = useState(null);

    const handleClick = () => {
        if (password === 'password') {
            setPassword('text');
            setShow('qari');
        } else {
            setPassword('password');
            setShow('itus');
        }        
    }
    

  return (
    <div className='flex justify-center items-center flex-col h-173 bg-asmber-100'>
        <div className='flex justify-center items-start flex-col w-120 h-110 p-10 shadow-2xl shadow-balck rounded-2xl bg-amber-50'>
            <div>
                <h1 className='text-5xl font-bold'>Sign In</h1>
                <p className='text-2xl py-1'>Welcome back you've been missed!</p>
                <p className='text-sm pb-5'>Let's experience the joy of our app</p>
            </div>

            <label htmlFor="email address or username">Email Address or Username</label>
            <div className="w-100 border border-gray-500 px-2 py-1 rounded-sm focus:border-gray-600 my-2">
                <input type="email" name="email" id="email" placeholder='Enter email' className='w-full border-none outline-none ' />
            </div>
            
            <label htmlFor="Email password">Password</label>
            <div className="w-100 border border-gray-500 px-2 py-1 rounded-sm focus:border-gray-600 flex my-2">
                <input type={password} name="password" id="password" placeholder='Enter password' className='w-full border-none outline-none ' onChange={(e) => setPasswords(e.target.value)} />
                <span className='text-blue-600 hover:cursor-pointer'  onClick={handleClick}>{passwords && show}</span>
            </div>
            
            <div className="w-100 justify-between px-2 py-1 flex">
                <div> <input type="checkbox" name="checkbox" id="" /> Remember me</div>

                <p className='text-green-500 cursor-pointer hover:underline' onClick={() => alert("we're on working this functionality!")}>Forgot Password?</p>
            </div>
            
            <div className="w-100 justify-between px-2 py-1 flex">
            <p> </p> <button className='bg-green-600 text-white px-3 py-1 text-2xl font-black rounded-2xl'>Login</button>
            </div>


            <div className="w-100 justify-between px-2 py-1 flex">
                <p>Dont't have an account? <Link to={'/sign-up'} className='text-green-500 cursor-pointer hover:underline'>Sign Up</Link></p>
            </div>

        </div>
    </div>
  )
}

export default SignIn