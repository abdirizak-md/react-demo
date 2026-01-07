import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, decreaseQty, increaseQty, removeItem } from '../cart/cartSlice';

function AddToCart() {
  const dispatch = useDispatch();
  const {items, total} = useSelector((state) => state.cart);

  const [text, setText] = useState('');

  const sampleProducts = {id: 1, name: 'lapton', price: 450}

  return (
    <div className='flex justify-center items-center flex-col '>
      <div>
        <h1 className='text-4xl font-extrabold my-3'>Shopping cart using (Redux toolkit)</h1>
      </div>

    <div className='flex'>
      <div className='bg-amber-50 px-2 py-1 rounded-lg'>
        <img src="../assets/country-3.jpg" alt="" />
        <button onClick={() => dispatch(addItem(sampleProducts))}>Add laptop $450</button>
      </div>
    </div>


      <div className='bg-blue-50 px-3 py-1'>
        <ul>
          {
            items.map((item) => (
              <>
                <li key={item.id}>
                  {item.name} | {item.price} x {item.qty}
                </li>
                <div className='mx-2'>
                  <button className='bg-green-300 text-2xl px-2 py-1 text-white  rounded-lg mx-2' onClick={() => dispatch(increaseQty(item.id))}>+</button>
                  <button className='bg-red-400 text-2xl px-2 py-1 text-white  rounded-lg mx-2' onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                  <button className='bg-red-800 text-2xl px-2 py-1 text-white  rounded-lg mx-2' onClick={() => dispatch(removeItem(item.id))}>remove</button>
                </div>
              </>
            ))
          }
        </ul>
      </div>

      <div className='bg-amber-50 p-2 my-3'>
        <p className='text-2xl'><span className='text-2xl font-bold'>Total: </span>${total}</p>
      </div>

    </div>
  )
}

export default AddToCart