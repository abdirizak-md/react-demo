import { useState } from 'react'

function CounterApp() {
    const [counter, setCounter] = useState(0);
    
    return (
    <div className="flex justify-center items-center flex-col">
      <div className="text-4xl font-bold py-6 text-black">Counter App</div>

      <button className="text-5xl p-2 py-5 text-black">{counter}</button>

      <div className='bg-gray-50 p-5 rounded-full'>
        <button onClick={() => setCounter(counter - 1)} className="cursor-pointer text-3xl px-5 py-1 bg-red-500 rounded-2xl m-2 text-white">-</button>
        <button onClick={() => setCounter(counter + 1)} className="cursor-pointer text-3xl px-5 py-1 bg-green-500 m-2 rounded-2xl text-white">+</button>
        <button onClick={() => setCounter(0)} className="cursor-pointer text-3xl px-5 py-1 bg-red-700 rounded-2xl m-2 text-white">reset</button>
     </div>
    </div>
  )
}

export default CounterApp