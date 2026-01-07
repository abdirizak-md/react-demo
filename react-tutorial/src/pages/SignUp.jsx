import React, { useState } from 'react'
import {Link} from 'react-router-dom'

function SignUp() {
    const [show, setShow] = useState('show');
    const [showCon, setShowCon] = useState('show');
    const [password, setPassword] = useState('password');
    const [passwordCon, setPasswordCon] = useState('password');

    const [passwordV, setPasswordV] = useState(null);
    const [passwordConV, setPasswordConV] = useState(null);


    const handleShowOrHide = () => {
        if (password === 'password') {
            setPassword('text');
            setShow('hide')
        } else {
            setPassword('password');
            setShow('show')
        }
    }

    const handleShowOrHideCon = () => {
        if (passwordCon === 'password') {
            setPasswordCon('text');
            setShowCon('hide');
        } else {
            setPasswordCon('password');
            setShowCon('show')
        }
    }

  return (
    <div className='flex justify-center items-center flex-col h-173 bg-asmber-100'>
        <div className='flex justify-center items-start flex-col w-120 h-120 p-10 shadow-2xl shadow-balck rounded-2xl bg-amber-50'>
            <div>
                <h1 className='text-5xl font-bold'>Sign UP</h1>
                <p className='text-2xl py-1'>Sign up for free our app trusted by milloins</p>
                <p className='text-sm pb-5'>Sign up only in a minute for free</p>
            </div>

            <label htmlFor="email">Email Address</label>
            <div className="w-100 border border-gray-500 px-2 py-1 rounded-sm focus:border-gray-600 my-2">
                <input type="email" name="email" id="email" placeholder='Enter email' className='w-full border-none outline-none ' />
            </div>
            
            <label htmlFor="password">Password</label>
            <div className="w-100 border border-gray-500 px-2 py-1 rounded-sm focus:border-gray-600 flex my-2">
                <input type={password} name="password" id="password" placeholder='Enter password' className='w-full border-none outline-none ' onChange={(e) => setPasswordV(e.target.value)}/>
                <span className='text-blue-600 hover:cursor-default' onClick={handleShowOrHide}>{passwordV && show}</span>
            </div>
            
            <label htmlFor="passwordc">Password Confirm</label>
            <div className="w-100 border border-gray-500 px-2 py-1 rounded-sm focus:border-gray-600 flex my-2">
                <input type={passwordCon} name="password" id="passwordc" placeholder='Enter password confirm' className='w-full border-none outline-none ' onChange={(e) => setPasswordConV(e.target.value)}/>
                <span className='text-blue-600 hover:cursor-default' onClick={handleShowOrHideCon}>{passwordConV && showCon}</span>
            </div>
            
            <div className="w-100 justify-between px-2 py-1 flex">
            <p> </p> <button className='bg-green-600 text-white px-3 py-1 text-2xl font-black rounded-2xl'>Sign Up</button>
            </div>


            <div className="w-100 justify-between px-2 py-1 flex">
                <p>Already have an account? <Link to={'/sign-in'} className='text-green-500 cursor-pointer hover:underline'>Sign In</Link></p>
            </div>

        </div>
    </div>
  )
}

export default SignUp