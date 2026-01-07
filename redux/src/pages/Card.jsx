import React from 'react'

const Card = () => {
  return (
    <div className='flex flex-col justify-center items-center h-screen bg-amber-50 shadow-red-500'>
        <div className='flex flex-col  w-100 px-5 py-3 rounded-lg bg-amber-50  shadow-amber-800 shadow'>
            <div className='flex justify-between items-center'>
                <div>
                    <h1 className='text-3xl font-bold'>Share with people</h1>
                    <p className='text-gray-500'>Invite people to edit your article</p>
                </div>
                <div className='w-10 h-10 rounded-full cursor-default flex flex-col justify-center items-center text-center text-white text-2xl font-bold'>❌</div>
            </div>

            <div className='flex items-center py-5'>
                <div className='bg-gray-50 border border-black w-full h-8 rounded-l-sm'>
                    <input type="text" placeholder='Enter your eamil' className='h-full w-full outline-none px-2 text-2xl placeholder:text-lg'/>
                </div>

                <button className='px-1 bg-red-400 w-30 py-1 text-white font-medium rounded-r-sm'>Send Invite</button>
            </div>

            <div className='flex flex-col justify-start'>
                <div className='text-2xl py-3'>Editors</div>
                <div className='flex justify-between items-center border-t px-3 py-2'>
                    <div className='flex items-center'>
                        <img src="./assets/asset-025.png" alt="profile" className='w-15 h-15 rounded-full' />
                        <div className='px-2'>
                            <h1 className='text-black/90 font-medium'>Rizeh Moha</h1>
                            <p className='text-black/90 '>UI/UX Designer</p>
                        </div>
                    </div>
                    <div className='text-amber-500 underline cursor-default'>Remove</div>
                </div>

                <div className='flex justify-between items-center border-t border-b px-3 py-2'>
                    <div className='flex items-center'>
                        <img src="./assets/asset-028.png" alt="profile" className='w-15 h-15 rounded-full' />
                        <div className='px-2'>
                            <h1 className='text-black/90 font-medium'>Cabdi Moha</h1>
                            <p className='text-black/90 '>Developer</p>
                        </div>
                    </div>
                    <div className='text-amber-500 underline cursor-default'>Remove</div>
                </div>

                <div className='flex justify-between items-center  border-b px-3 py-2'>
                    <div className='flex items-center'>
                        <img src="./assets/pexels-photo.webp" alt="profile" className='w-15 h-15 rounded-full' />
                        <div className='px-2'>
                            <h1 className='text-black/90 font-medium'>Ibnu Moha</h1>
                            <p className='text-black/90 '>Product Manager</p>
                        </div>
                    </div>
                    <div className='text-amber-500 underline cursor-default'>Remove</div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Card