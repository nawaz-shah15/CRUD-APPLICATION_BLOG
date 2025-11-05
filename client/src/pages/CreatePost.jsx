// import React, { useEffect, useState } from 'react'
// import Axios from 'axios'
// import '../App.css'
// const CreatePost = () => {

//   const [userName, setUserName] = useState("");
//   const [title, setTtile] = useState("");
//   const [text, setText] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);

// const submitPost = ()=>{
//   Axios.post("http://localhost:3002/api/create", {
//      userName: userName,
//       title: title,
//        text: text
//       })
// }


//   return (
//     <div className='CreatePost'>
//         <div className='uploadPost'>
//           <label>User Name</label>
//             <input type='text' onChange={(e)=>{
//                 setUserName(e.target.value)
//             }} />
//             <label>Title</label>
//             <input type='text' onChange={(e)=>{
//                 setTtile(e.target.value)
//             }} />
//             <label>Post Text</label>
//             <textarea  onChange={(e)=>{
//                 setText(e.target.value)
//             }}/>

//             <button className='btn-submit'onClick={submitPost}>Submit</button>
//         </div>
//     </div>
//   )
// }

// export default CreatePost








import React, { useState } from "react";
import Axios from "axios";
import "../App.css";

const CreatePost = () => {
  const [userName, setUserName] = useState("");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitPost = async (e) => {
    e.preventDefault(); // Prevent form reload
    setIsSubmitting(true);

    try {
      const response = await Axios.post("http://localhost:3002/api/create", {
        userName,
        title,
        text,
      });

      console.log("✅ Post successfully created:", response.data);

      // ✅ Clear input fields after successful submission
      setUserName("");
      setTitle("");
      setText("");
    } catch (error) {
      console.error("❌ Error creating post:", error);
      alert("Something went wrong while creating the post.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="CreatePost">
      <form className="uploadPost" onSubmit={submitPost}>
        <label>User Name</label>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter your name"
          required
        />

        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter blog title"
          required
        />

        <label>Post Text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write something..."
          required
        ></textarea>

        <button className="btn-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
