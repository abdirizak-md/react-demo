import { useState } from "react"

function ToDoApp() {

  const [task, setTask] = useState('');
  const [list, setList] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState('');

  const AddTask = () => {
    if(task.trim() === '') return
    
    if(editingIndex !== null){
      setList(list.map((item,i)=> (
        i === editingIndex ? {...item, text:task} :item
      )))
      setEditingIndex(null)
    }else{
      const newList = {
        id: Date.now(),
        text: task,
        complete: false
      }
      setList([...list, newList])
      
    }
    setTask("");

    

  }

  const startEditing = (index) => {

    setTask(list[index].text);
        setEditingIndex(index);
        
  }

  // const saveUpdate = (index) => {
  //   const updatedList = [...list];
  //   updatedList[editingIndex] = editingText;
  //   setTask(updatedList);
  //   setEditingIndex(null);
  //   setEditingText('');
  // }

  const deleteTask = (index) => {
    setList(list.filter((_, i) => i !== index));    
  }

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-4xl py-5 font-black">Todo App</h2>

      <div className="flex">

      <div className="flex justify-center bg-gray-50 border border-gray-400 rounded-sm px-2 py-1">
        <input type="text" name="task" value={task} placeholder="Add Task..." className="border-none outline-none text-lg" onChange={(e) => setTask(e.target.value)}/>
      </div>

        <button className="bg-gray-900 text-white text-lg p-4 cursor-pointer" onClick={AddTask}>

          {editingIndex !== null ? "update task" :"add task"}
        </button>

      </div>

      <div className="flex justify-between px-2 py-1">
      
      <ul className="flex flex-col justify-star">
        {list.map((item, index) => (
          <>
          <div className="flex py-1 px-2 justify-between">

            <li key={index} className="w-100 flex justify-star border-b-2 bg-gray-500 rounded-l-md px-5 py-2 text-white text-2xl mx-2">
                  {item.text}
            </li>
            <button className="bg-orange-300 text-white text-2xl p-2 cursor-pointer mr-2" onClick={()=>startEditing(index)}>Update</button>

            <button className="bg-red-900 text-white text-2xl p-2 rounded-r-md cursor-pointer" onClick={() => deleteTask(index)}>delete</button>

          </div>
          </>
        ))}
      </ul>

      </div>
    </div>
  )
}

export default ToDoApp


// const { useState } = React;

// function ToDoApp() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState(null);
//   const [error, setError] = useState("");

//   const API_KEY = "YOUR_API_KEY_HERE";

//   const fetchWeather = async () => {
//     if (!city.trim()) return;

//     try {
//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
//       );
//       const data = await res.json();

//       if (data.cod === "404") {
//         setError("City not found");
//         setWeather(null);
//         return;
//       }

//       setWeather(data);
//       setError("");
//     } catch {
//       setError("Error fetching weather");
//       setWeather(null);
//     }
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h1>Weather App</h1>

//       <input
//         placeholder="Enter city"
//         value={city}
//         onChange={(e) => setCity(e.target.value)}
//       />
//       <button onClick={fetchWeather}>Search</button>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       {weather && (
//         <div style={{ marginTop: "20px" }}>
//           <h2>{weather.name}</h2>
//           <p>Temp: {weather.main.temp} °C</p>
//           <p>Humidity: {weather.main.humidity}%</p>
//           <p>Wind: {weather.wind.speed} m/s</p>
//           <p>{weather.weather[0].description}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ToDoApp;



// const { useState } = React;

// function ToDoApp() {
//   const [task, setTask] = useState("");
//   const [list, setList] = useState([]);
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [editingText, setEditingText] = useState("");

//   const addTask = () => {
//     if (!task.trim()) return;
//     setList([...list, task]);
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     setList(list.filter((_, i) => i !== index));
//   };

//   const startEditing = (index) => {
//     setEditingIndex(index);
//     setEditingText(list[index]);
//   };

//   const saveTask = () => {
//     const updatedList = [...list];
//     updatedList[editingIndex] = editingText;
//     setList(updatedList);
//     setEditingIndex(null);
//     setEditingText("");
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h1>Todo App</h1>

//       {/* Add New Task Section */}
//       <input
//         value={editingText ? editingIndex : task }
//         onChange={(e) => setTask(e.target.value)}
//         placeholder="Enter task"
//       />
//       <button onClick={addTask}>Add</button>

//       <ul style={{ listStyle: "none", padding: 0 }}>
//         {list.map((item, index) => (
//           <li key={index} style={{ marginBottom: "10px" }}>
            
//             {/* Editing Mode */}
//             {editingIndex === index ? (
//               <>
//                 <input
//                   value={editingText}
//                   onChange={(e) => setEditingText(e.target.value)}
//                 />
//                 <button onClick={saveTask} style={{ marginLeft: "8px" }}>
//                   Save
//                 </button>
//                 <button
//                   onClick={() => setEditingIndex(null)}
//                   style={{ marginLeft: "5px" }}
//                 >
//                   Cancel
//                 </button>
//               </>
//             ) : (
//               <>
//                 {item}
//                 <button
//                   style={{ marginLeft: "10px" }}
//                   onClick={() => startEditing(index)}
//                 >
//                   Edit
//                 </button>
//                 <button
//                   style={{ marginLeft: "5px" }}
//                   onClick={() => deleteTask(index)}
//                 >
//                   ✖
//                 </button>
//               </>
//             )}

//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default ToDoApp





// import { useState } from "react"

// function Post() {

//   const [popup, setPopup] = useState(false);
//   const [postName, setPostName] = useState('');
//   const [postDesc, setpostDesc] = useState('');
//   const [postImage, setPostImage] = useState(null);

//   const [postList, setPostList] = useState([]);

//   // console.log(postImage);
  


//   const addPosts = () => {
//     if(!postName.trim() && !postDesc.trim()) return alert('please fill the fields!')
        
        
//         const newPostList = {
//             names: postName,
//             desc: postDesc,
//             image: postImage
//         }

        
//         setPostList([...postList, newPostList]);
//         setPostName("");
//         setpostDesc("");
//         setPostImage(null);
    
    
//     setPopup(popup ? false : true);
//   }



//   return (
//     <div className="flex flex-col">

//       { popup && <button className="text-2xl my-5 bg-green-300 px-3 py-2 rounded-r-full w-50" onClick={popup ? setPopup(true) : setPopup(false)}>New post</button>}
        
//       <div className="flex flex-col justify-center items-center  bg-gray-100 p-3 rounded-lg">

//           <div className="flex justify-center bg-gray-50 rounded-sm px-2 py-0.5 flex-col my-2">
//             <input type="text" name="postName" value={postName} placeholder="post name..." className="border-none outline-none text-lg my-2" onChange={(e) => setPostName(e.target.value)}/>
//           </div>

//           <div className="flex justify-center bg-gray-50 rounded-sm px-2 py-0.5 flex-col my-2">
//             <input type="text"  name="postDesc" value={postDesc} placeholder="post desc..." className="border-none outline-none text-lg" onChange={(e) => setpostDesc(e.target.value)}/>
//           </div>

//           <div className="flex justify-center bg-gray-50 rounded-sm px-2 py-0.5 flex-col my-2">
//             <input type="file" name="profile" id="profile" onChange={(e) => setPostImage(e.target.files[0])}/>
//           </div>

//             <button className="bg-gray-900 text-white text-lg p-1 cursor-pointer mt-5" onClick={addPosts}>Add Post</button>

//       </div>
        
//         <div className="">

//           <ul>
//               {
//                   postList.map((post) => (
//                       <>        
//                       {/* {console.log(post.image)}  */}

//                           <li className="text-2xl font-black bg-gray-400 px-3 py-1">{post.names}</li>
//                           <li className="text-md text-black">{post.desc}</li>                   
//                           {post.image && <img src={URL.createObjectURL(post.image)} alt="profile" style={{width: '100px', height: '100px'}}/>}
//                       </>
//                   ))
//               }            
//           </ul>

//         </div>
//     </div>
//   )
// }

// export default Post