import { useEffect, useState } from 'react';
import CreatePost from '../reactFromScratch/components/CreatePost';
import Header from '../reactFromScratch/components/Header';
import Login from '../reactFromScratch/components/Login';

function Posts() {
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        document.title = user ? `${user} 's feed` : 'Please login!'
    }, [user])

    if(!user) return <Login setUser={setUser}/>
  return (
    <>
        <Header user={user} setUser={setUser}/>
        <CreatePost user={user} posts={posts} setPosts={setPosts}/>
        {
            posts.map((post, index, indexs) => (
            <>
                <p key={index}>{post.content}</p>
                {post.image && <img key={indexs} src={URL.createObjectURL(post.image)} alt="profile" width={300} />}

                <p className={user ? 'text-2xl px-1' : ''}>{user}</p>
            </>
            ))
        }
    </>
  )
}

export default Posts