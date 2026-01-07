import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, deleteTodo, toggleTodo } from '../todoapp/action';

function TodoApp() {
  const [text, setText] = useState('');
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if(text.trim() === '')  return
    dispatch(addTodo(text));
    setText('');
  }


  return (
    <div className='flex flex-col justify-center items-center'>
      <h1 className='text-5xl font-extrabold my-3'>Redux Todo App</h1>
      <div className='flex'>
        <div className='bg-gray-200 rounded-l-lg border'>
          <input type="text" className='w-full rounded-l-lg px-3 py-1 text-2xl' placeholder='Add todo text...' onChange={(e) => setText(e.target.value)} value={text} />
        </div>
          <button className='bg-gray-800 px-4 py-1 text-white rounded-r-lg cursor-pointer' onClick={handleAddTodo}>Add Todo</button>
      </div>

        <ul className='my-3'>
          {
            todos.map((todo) => (
              <li className='w-full cursor-default text-2xl my-2 bg-amber-50'  key={todo.id} onClick={() => dispatch(toggleTodo(todo.id))}>
                <span className={todo.completed ? 'line-through' : ''} >{todo.text} </span>

                <button className='px-2 py-1 bg-red-400 text-white text-2xl' onClick={() => dispatch(deleteTodo(todo.id))}>delete</button>
              </li>

            ))
          }
        </ul>

    </div>
  )
}

export default TodoApp