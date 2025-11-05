import React, { useEffect, useState } from 'react'
import Axios from 'axios'
import { useNavigate } from 'react-router-dom'


const MainPage = () => {

  const [ postList, setPostList] = useState([]);
    const navigate = useNavigate(); // ✅ useNavigate instead of useHistory

  useEffect(()=>{
      Axios.get("http://localhost:3002/api/get").then((data)=>{

        setPostList(data.data)
        
      })
  }, [])

  const likePost = (id) =>{
            Axios.post(`http://localhost:3002/api/like/${id}`).then((response)=>{

        // alert("You liked a post")
        
      })
  }

console.log("Postmaster <><><><",postList);

  return (
    <div className='MainPage'>
       <div className='postContainer'>
        {
          postList.map((it, key)=>{
            const {id, title, post_text, user_name, likes } = it
            return (
            <div className='Post' key={id}
          //    onClick={() => 
          //   navigate(`/post/${id}`)
          // }
            >
            <h1 className='title' onClick={() => navigate(`/post/${id}`)}>{title}</h1>
            <p>Content: {post_text}</p>
            <h4 className='likes'>{likes}</h4>
            <button onClick={()=>{likePost(id)}}>Like 👍</button>
            <h3>Name: {user_name}</h3>
            
        </div>
            )
          })
        }

       </div>
    </div>
  )
}

export default MainPage


// hey bhai lets do
