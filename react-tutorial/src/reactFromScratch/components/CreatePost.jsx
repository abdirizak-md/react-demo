import { useRef, useState } from 'react';

function CreatePost({posts, setPosts, user}) {
    const [content, setContent] = useState('');
    const [image, setImage] = useState(null);

    const imageRef = useRef();
    const contentRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!content && !image) return alert('Please fill the fields!')
        const newPosts = {content, image}
        setPosts([newPosts, ...posts]);
        setContent('');
        imageRef.current.value = ''
        contentRef.current.focus();
    }
  return (
    <div>
        <h1>Create posts</h1>

        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='create post' ref={contentRef} value={content} onChange={(e) => setContent(e.target.value)}/>
            <input type="file" onChange={(e) => setImage(e.target.files[0])} ref={imageRef}/>
            <button type="submit">Submit</button>
        </form>

        
    </div>
  )
}

export default CreatePost