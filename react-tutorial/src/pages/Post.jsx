import { useState } from "react"

function Post() {
  
  const [popUp, setPopUp] = useState(false);
  const [addPost, setAddPost] = useState('');
  const [addDesc, setAddDesc] = useState('');
  const [addFile, setAddFile] = useState(null);  

  const [editingIndex, setEditingIndex] = useState(null);  

  const [box, setBox] = useState(false);  

  const [postLists, setPostLists] = useState([]);


  const AddToPost = () => {
    if(!addPost.trim() && !addDesc.trim() && !addFile.trim()) return alert('Please fill the fields!');

    if (editingIndex !== null) {
      setPostLists(postLists.map((posts, i) => (
        i === editingIndex ? {...posts, post: addPost, desc: addDesc, images: addFile} : posts
      )));

      setEditingIndex(null);
      setAddPost('');
      setAddDesc('');
      setAddFile(null);

    } else {

    const newPosts = {
        post: addPost,
        desc: addDesc,
        images: addFile
    }

    setPostLists([...postLists,newPosts]);

    localStorage.setItem('posted', postLists);

    setAddPost('');
    setAddDesc('');
    setAddFile(null);

    setBox(true);


    
  }

  } 

  const startEditing = (index) => {
    setAddPost(postLists[index].post);
    setAddDesc(postLists[index].desc);
    setAddFile(postLists[index].images);
    setEditingIndex(index);
  }

  const deletePost = (index) => {
    setPostLists(postLists.filter((_, i) => i != index));
  }

  return (
    <div className="flex flex-col m-2">
      <div className='flex items-center flex-col' >
        <button className="bg-green-400 px-5 py-1 rounded-lg text-white my-5" onClick={() => popUp ? setPopUp(false) : setPopUp(true)}>New Post</button>

        { popUp && <div className="my-3">

          <div className="bg-gray-400 border border-white rounded-sm text-white px-3 py-2 w-100">
            <input type="text" placeholder="Add Post.." name="addPost"  className="w-full border-none outline-none text-2xl" value={addPost} onChange={(e) => setAddPost(e.target.value)}/>
          </div>
          
          <div className="bg-gray-400 border border-white rounded-sm text-white px-3 py-2 w-100 my-3">
            <input type="text" placeholder="Add Desc.." name="addDesc"  className="w-full border-none outline-none text-2xl" value={addDesc} onChange={(e) => setAddDesc(e.target.value)}/>
          </div>

          <div className="bg-gray-400 border border-gray-400 rounded-sm text-white px-3 py-2 w-100 my-3">
            <input type="file" name="addFile"  className="w-full border-none outline-none text-2xl" onChange={(e) => setAddFile(e.target.files[0])}/>
          </div>

          <div className="bg-black font-bold border text-center border-gray-400 rounded-sm text-white px-3 py-2 w-100 my-3">
            <button className="text-2xl" onClick={AddToPost}>
              {editingIndex !== null ? 'edit post' : 'add post'}
            </button>
          </div>

        </div> }

      </div>


      { box && <div className="rounded-lg my-2">
          <ul className="grid grid-cols-3 grid-flow-row gap-2 p-4 m-4">
            {postLists.map((post, index, indexs, ind) => (
              <div>  
                <li className="px-3 py-1">Post {}</li>
                <li key={index} className="text-4xl font-bold px-2 w-100 my-1">{post.post}</li>
                <div  className="text-4xl font-bold px-2 w-100 h-80 flex flex-col justify-between py-2">
                  <p key={indexs} className="text-sm px-2 py-1 my-1">{post.desc}</p>
                  { post.images &&  <img key={ind} src={URL.createObjectURL(post.images)} alt="profile" className="h-60" />}

                  <div className="flex justify-between my-2">
                    <button onClick={() => deletePost(index)} className="bg-red-300 px-2 py-1 text-white text-sm rounded-lg cursor-pointer">delete</button>
                    <button onClick={() => startEditing(index)} className="bg-green-300 px-2 py-1 text-white text-sm rounded-lg cursor-pointer">edit</button>
                  </div>
                </div>
              </div>
            ))}
          </ul>
      </div>}
    </div>
  )
}

export default Post