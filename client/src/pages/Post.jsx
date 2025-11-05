import React, { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Axios from "axios";

const Post = () => {
  const [post, setPost] = useState({});

  let { postId } = useParams();


  useEffect(() => {
   Axios.get(`http://localhost:3002/api/getFromId/${postId}`).then((data) => {
   console.log(data);
      setPost({
      title: data.data[0].title,
      postText: data.data[0].post_text,
      userName: data.data[0].user_name,
    });
  });

  }, []);
  return (
    <div className="Post-parent">
      <div className="post-box">
        <h1>{post.title}</h1>
        <p>{post.postText}</p>
        <h4>{post.userName}</h4>
      </div>
    </div>
  );
};

export default Post;
