import { useDispatch, useSelector } from 'react-redux';
import { decreament, increament, increamentBy } from '../counterSlicer';

function CounterApp() {
    const count = useSelector((state ) => state.counter.value);
    const dispatch = useDispatch();
  return (
    <div className="flex justify-center items-center flex-col">
      <h1 className="text-4xl my-3">Redux Counter</h1>
      <h2 className="font-extrabold">{count}</h2>

      <button className="bg-amber-200 text-2xl p-2 my-2 text-white cursor-pointer text-center rounded-2xl" onClick={() => dispatch(increament())}>+ Increament</button>
      <button className="bg-red-200 text-2xl p-2 my-2 text-white cursor-pointer text-center rounded-2xl" onClick={() => dispatch(decreament())}>+ Decreament</button>

      <button className="bg-green-200 text-2xl p-2 my-2 text-white cursor-pointer text-center rounded-2xl" onClick={() => dispatch(increamentBy(5))}>+ increamentBy 5</button>
    </div>
  )
}

export default CounterApp