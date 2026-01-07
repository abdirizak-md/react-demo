
function SignIn() {
  return (
    <div className='flex justify-center items-center'>
      <div className='flex flex-col justify-between items-center rounded-lg shadow-2xl h-100 w-100 px-2 py-1'>
        <div className='flex flex-col justify-center'>

          <h2 className='text-3xl font-black my-1'>Sign into your account</h2>
          <span className='text-gray-600 mb-2'>New gigs personalized for you are waiting</span>

          <form action="" className='flex flex-col my-3'>
            <div className='my-3'>
              <label className='font-semibold mb-1' htmlFor="email">Email</label>
              <div className='w-full border shadow-2xl border-gray-800 rounded-sm mt-1'>
                <input className='w-full px-1 text-2xl' type="email" name="email" id="email" placeholder='Enter your email'/>
              </div>
            </div>

            <div className='mb-2'>
              <label className='font-semibold mb-1' htmlFor="password">Password</label>
              <div className='w-full border shadow-2xl border-gray-800 rounded-sm mt-1 flex items-center justify-center'>
                <input className='w-full px-1 text-2xl' type="password" name="password" id="password" placeholder='********'/>
              </div>
            </div>

            <div className='flex justify-end items-end'>
              <p><a href="#" className='underline'>Forgot Password?</a></p>
            </div>

            <button type="submit" className='px-2 py-0.5 text-white bg-orange-500 rounded-2xl my-2 text-lg'>Sign In</button>

            <div className='flex justify-center'>
              <span className='text-gray-500'>Can't Sign in? <a href="#" className='text-black underline font-semibold'>Reset Password</a></span>
            </div>
          </form>
        </div>

        <div className='my-2'> 
          <p className='text-gray-600'>Don't have an account? <a href="#" className='text-black underline font-semibold'>Sign Up</a></p>
        </div>
      </div>

      {/* <div> 
        <img src="../assets/country-3.jpg" alt="profile" width={200} />
      </div> */}
    </div>
  )
}

export default SignIn