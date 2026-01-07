import React, { use, useCallback, useEffect, useMemo, useState } from 'react'


    // useCallback memoizes a function, so it keeps the same reference between renders.
    // Useful for passing callbacks to optimized child components.
    function Button({onClick}) {
        console.log('button rendered');
        return <button onClick={onClick}>Click</button>   
    }

function Hooks() {
    const [users, setUsers] = useState([]);

    // useEffect lets you perform side effects in function components,
    //  like fetching data, subscribing to events, or manually changing the DOM.
    //  It runs after render and can clean up when the component unmounts.
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data))
    }, []);



    // useState allows you to store and update state in a functional component.
    const [count, setCount] = useState(0);


    // useMemo memoizes a calculation so that expensive computations aren’t repeated on every render.
    function FilteredList({ items }) {
    const activeItems = useMemo(() => items.filter(i => i.active), [items]);
    return <ul>{activeItems.map(i => <li key={i.id}>{i.name}</li>)}</ul>;
    }


    // usecalback
    const [increment, setIncrement] = useState(0)
    const handleClick = useCallback(() => setIncrement(c => c + 1), []);


    // The Context API allows you to share data globally without passing props manually at every level.
    
  return (
    <div>
        <p>jsonplaceholder</p>
        <ul>
            {
                users.map(user => (
                    <li key={user.id}>{user.name}</li>
                ))
            }
        </ul>

        <div className='flex flex-col justify-center'>
           <p className='text-2xl font-black'>{count}</p>
            <p className='text-2xl bg-amber-50 p-2 rounded-2xl w-10' onClick={() => setCount(count + 1)}>+</p>
        </div>

        <div>
            <p>{increment}</p>
            <Button onClick={handleClick}/>
        </div>
    </div>
  )
}

export default Hooks