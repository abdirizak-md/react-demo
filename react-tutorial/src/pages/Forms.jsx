import { useState } from 'react';

function Forms() {

    const [username, setusername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwords, setPasswords] = useState('password');
    
    const [submit, setSubmit] = useState(false);
    
    
    const [passwordShowHide, setPasswordShowHide] = useState('show');


    const handleSubmit = (e) => {
        e.preventDefault();

        setSubmit(true);
    }

    const showOrHidePassword = () => {
        if (passwords === 'password') {
            setPasswords('text');
            setPasswordShowHide('hide');
        } else {
            setPasswords('password');
            setPasswordShowHide('show');
        }
    }


  return (
    <div className='flex justify-center items-center flex-col my-4'>
        <h1 className='text-3xl my-3'>Basic Forms</h1>

        <form action="action" onSubmit={handleSubmit}>
            <label htmlFor="username" className='text-lg'>Username</label>
            <div className='flex flex-col bg-amber-50 w-80 border-black-50 border-2 rounded-sm'>
                <input className='px-3 text-2xl w-full' type="text" name='username' placeholder='username' value={username} onChange={(e) => setusername(e.target.value)} />
            </div>

            <label htmlFor="email" className='text-lg'>email</label>
            <div className='flex flex-col bg-amber-50 w-80 border-black-50 border-2 rounded-sm'>
                <input className='px-3 text-2xl w-full' type="email" name='email' placeholder='email' value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <label htmlFor="password" className='text-lg'>password</label>
            <div className='flex justify-between px-3 bg-amber-50 w-80 border-black-50 border-2 rounded-sm'>
                <input className='text-2xl w-full border-none outline-none' type={passwords} name='password' placeholder='password' value={password} onChange={(e) => setPassword(e.target.value)} />
                <span className='text-blue-500 cursor-default' onClick={showOrHidePassword}>{password && passwordShowHide}</span>
            </div>


            <button type="submit" className='mt-4 bg-green-300 px-5 text-2xl rounded-2xl text-white'>Submit</button>
        </form>


        {submit && <div>
            <h1>Submitted data</h1>

            <p><strong>Name: </strong>{username}</p>
            <p><strong>Email: </strong>{email}</p>
            <p><strong>Password: </strong>{password}</p>
        </div>}
    </div>
  )
}

export default Forms