import React, { useState } from 'react'

function CalculatorApp() {
  
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');


  const addNumbers = () => {
    setResult(Number(num1) + Number(num2));
  }
  const substractNumbers = () => {
    setResult(Number(num1) - Number(num2));
  }
  const multiplyNumbers = () => {
    setResult(Number(num1) * Number(num2));
  }
  const divideNumbers = () => {
    if (num2 === 0) {
      alert(`error {num1} by zero 0`);
    } else {
    setResult(Number(num1) / Number(num2));
    }
  }


  const clearInputs = () => {
    setNum1('');
    setNum2('');
    setResult('')
  }


  // calcutator app starts here
  const [input, setInput] = useState('');

  const handleClick = (value) => {
    setInput(input + value)
  }

  const calculate = () => {
    try {
      setInput(String(eval(input)))
    } catch (error) {
      setInput(error)
    }
  }

  const cleared = () => {
    setInput('')
  }

  return (
    <div className='flex justify-center items-center mt-5'>
      <div className='flex flex-col justify-center items-center my-1 shadow-2xl p-2 mx-5'>
        <h1 className='text-2xl font-black my-2'>Simple Calculator app</h1>

        <div className='flex-col flex'>
          <input className='bg-amber-50 text-center border-none outline-none my-1' type="text" placeholder='Enter number one' value={num1} onChange={(e) => setNum1(e.target.value)}/>
          <input className='bg-amber-50 text-center border-none outline-none' type="text" placeholder='Enter number two' value={num2} onChange={(e) => setNum2(e.target.value)}/>
        </div>

        <div>
          <button onClick={clearInputs} className='bg-amber-200 px-4 rounded-lg text-white text-2xl my-3 hover:text-red-500'>Clear</button>
        </div>

        <div className='px-3 py-1 my-2'>
          <button className='bg-gray-700 hover:text-green-300  px-5 text-2xl text-white m-1 rounded-lg' onClick={addNumbers}>+</button>
          <button className='bg-gray-700 hover:text-green-300  px-5 text-2xl text-white m-1 rounded-lg' onClick={substractNumbers}>-</button>
          <button className='bg-gray-700 hover:text-green-300  px-5 text-2xl text-white m-1 rounded-lg' onClick={multiplyNumbers}>*</button>
          <button className='bg-gray-700 hover:text-green-300  px-5 text-2xl text-white m-1 rounded-lg' onClick={divideNumbers}>/</button>
        </div>


        <div>
          <p><strong>Result: </strong> {result}</p>
        </div>
      </div>




      {/* calculator app */}

      <div className='flex flex-col justify-center items-center shadow-2xl w-60 h-100 mx-5'>

        <h1 className='text-2xl font-black'>Calculator App</h1>
        
        <div className='text-2xl my-2 border-2 w-50 text-left flex items-end justify-end px-2 rounded-lg'>
          {input || '0'}
        </div>

        <div className='flex bg-ambder-200 my-5'>

          <div className='grid grid-cols-3 grid-rows-5 w-fit'>
              {/* clear button */}
              <button onClick={cleared} className='bg-red-500 w-10 h-10 rounded-lg text-white m-1 text-2xl'>C</button>
              <button onClick={() => handleClick('()')} className='bg-gray-700 w-10 h-10 rounded-lg text-green-400 m-1 text-2xl'>()</button>
              <button onClick={() => handleClick('%')} className='bg-gray-700 w-10 h-10 rounded-lg text-green-400 m-1 text-2xl'>%</button>

              {[9, 8, 7, 6, 5, 4, 3, 2, 1].map(num => (
                <button key={num} onClick={() => handleClick(num)} className='bg-gray-700 w-10 h-10 rounded-lg text-white m-1 text-2xl'>{num}</button>
              ))}

              <button onClick={() => handleClick('0')} className='bg-gray-700 w-10 h-10 rounded-lg text-white m-1 text-2xl'>0</button>
              <button onClick={() => handleClick('00')} className='bg-gray-700 w-10 h-10 rounded-lg text-white m-1 text-2xl'>00</button>
              <button onClick={() => handleClick('.')} className='bg-gray-700 w-10 h-10 rounded-lg text-white m-1 text-2xl'>.</button>
          </div>

          <div className='flex flex-col justify-start items-start w-fit'>
              <button onClick={() => handleClick('/')} className='bg-gray-700 w-10 h-10 rounded-lg text-green-400 m-1 text-2xl'>/</button>
              <button onClick={() => handleClick('-')} className='bg-gray-700 w-10 h-10 rounded-lg text-green-400 m-1 text-2xl'>-</button>
              <button onClick={() => handleClick('*')} className='bg-gray-700 w-10 h-10 rounded-lg text-green-400 m-1 text-2xl'>*</button>
              <button onClick={() => handleClick('+')} className='bg-gray-700 w-10 h-10 rounded-lg text-green-400 m-1 text-2xl'>+</button>
              
              <button onClick={calculate} className='bg-green-400 w-10 h-10 rounded-lg text-white m-1 text-2xl'>=</button>

          </div>
        </div>
      </div>
    </div>
  )
}

export default CalculatorApp