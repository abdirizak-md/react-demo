import {Link} from 'react-router-dom'

const Pricing = () => {
  return (
    <div className="flex flex-col py-2 bg-gray-50-50 h-163 w-full">
        <div className="flex justify-around items-center">
            <ul className="flex cursor-default items-center">
                <Link to={'/dashboard'} className="text-4xl font-bold px-3">Combination</Link>
                <Link to={'/'} className="text-lg  font-medium px-3">Features</Link>
                <Link to={'/pricing'} className="text-lg  font-medium px-3">Pricing</Link>
                <li className="text-lg  font-medium px-3">About us</li>
                <li className="text-lg  font-medium px-3">FAQs</li>
                <li className="text-lg  font-medium px-3">Products</li>
                <li className="text-lg  font-medium px-3">Blog</li>
                <li className="text-lg  font-medium px-3">Contact us</li>
            </ul>
            <div className='flex gap-2 items-center'>
                <button className="bg-gray-300/50 px-3 font-semibold  rounded-lg py-1">Sign In</button>
                <button className="bg-black px-3 font-semibold text-white rounded-lg py-1">Get started</button>
            </div>
        </div>

        <div className='flex flex-col justify-center items-center my-6 py-2'>
            <span className='bg-gray-100 text-sm font-semibold px-3 py-1 rounded-lg'>🟢 We've just partnered with Coinbase <span className='px-2 text-gray-400'>feed -&gt;</span></span>

            <h1 className='py-3 text-6xl'>Pricing Plans</h1>

            <p className='text-sm text-gray-400'>Try our basic plan risk free for 30 days. Switch plans or cancel any time.</p>

            <div className='flex gap-2 my-5'>
                <button className='px-3 rounded-lg bg-black/10 py-1 font-medium'>Annual Pricing</button>
                <button className='px-3 rounded-lg bg-gray-100 text-black/70 py-1 font-medium'>Monthly Pricing</button>
            </div>
        </div>


        <div className='flex justify-between px-5'>
            <div className='flex flex-col bg-black/5 justify-between h-50 w-100 p-4'>
                <div>
                    <h1 className='text-2xl font-bold'>Basic plan</h1>
                    <p className='text-black/90 text-sm'>Best for small teams and freelancers</p>
                </div>

                <div className='flex flex-col justify-start items-start'>
                    <span className='text-3xl font-bold'>$32 <sub className='text-black/90 font-normal'>per month</sub></span>
                    <button className='bg-black text-white w-full py-2 mt-4 rounded-lg'>Start free trial</button>
                </div>
            </div>

            <div className='flex flex-col bg-black/5 justify-between h-50 w-100 p-4'>
                <div>
                    <h1 className='text-2xl font-bold'>Basic plan</h1>
                    <p className='text-black/90 text-sm'>Best for growing teams</p>
                </div>

                <div className='flex flex-col justify-start items-start'>
                    <span className='text-3xl font-bold'>$60 <sub className='text-black/90 font-normal'>per month</sub></span>
                    <button className='bg-black text-white w-full py-2 mt-4 rounded-lg'>Get started</button>
                </div>
            </div>

            <div className='flex flex-col bg-black/5 justify-between h-50 w-100 p-4'>
                <div>
                    <h1 className='text-2xl font-bold'>Basic plan</h1>
                    <p className='text-black/90 text-sm'>Best for large origanizations</p>
                </div>

                <div className='flex flex-col justify-start items-start'>
                    <span className='text-3xl font-bold'>$150 <sub className='text-black/90 font-normal'>per month</sub></span>
                    <button className='bg-black text-white w-full py-2 mt-4 rounded-lg'>Get started</button>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Pricing