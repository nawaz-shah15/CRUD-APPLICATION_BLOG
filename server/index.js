// const express = require('express');
// const db = require("./config/db");
// const cors = require('cors');
// const app = express();


// // const mysql = require('mysql2');
// // const bodyParser = require('body-parser')
// // Define a simple route
// // app.get('/', (req, res) => {
// //   res.send('Server is running successfully on port 3002 🚀');

// // });
// app.use(cors({
//   origin: 'http://localhost:5173', // Allow your Vite frontend
//   methods: ['GET', 'POST'],
//   credentials: true
// }));

// app.use(express.json())

// app.get('/api/get', (req, res) => {
//      db.query(
//      "SELECT * FROM posts",
//      (err, result)=>{
//       if(err){
//         console.log(err); 
//       }   
// res.send(result)
//      }
//    )
// });

// // another route
// app.get('/api/getFromId/:id', (req, res) => {

//       const id = req.params.id

//      db.query(
//      "SELECT * FROM posts WHERE id = ?", id,
//      (err, result)=>{
//       if(err){
//         console.log(err); 
//       }   
// res.send(result)
//      }
//    )
// });



// app.post('/api/like/:id', (req, res)=>{
//   const id = req.params.id
//        db.query(
//      "UPDATE posts SET likes = likes + 1 WHERE id = ?",
//      id,
//      (err, result)=>{
//       if(err){
//         console.log(err); 
//       }   
// res.send(result)
//      }
//    )

// })

// app.post('/api/create', (req, res)=>{
//   const username = req.body.userName;
//   const title = req.body.title;
//   const text = req.body.text;

//   console.log( "Han ji Bhai",username + title +text);
  
//    db.query(
//      "INSERT INTO posts (title, post_text, user_name) VALUES (?, ?, ?)", [ title, text, username],
//      (err, result)=>{
//       if(err){
//         console.log(err); 
//       }   
//       console.log(result);
//      }
//    )
// })


// // Start the server
// app.listen(3002, () => {
//   console.log('running on port 3002');
// });













const express = require("express");
const db = require("./config/db");
const cors = require("cors");
const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // your Vite frontend
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json());

// ✅ Fetch all posts
app.get("/api/get", (req, res) => {
  db.query("SELECT * FROM posts", (err, result) => {
    if (err) {
      console.error("❌ Error fetching posts:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});

// ✅ Fetch post by ID
app.get("/api/getFromId/:id", (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM posts WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("❌ Error fetching post:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});

// ✅ Like a post
app.post("/api/like/:id", (req, res) => {
  const id = req.params.id;

  db.query("UPDATE posts SET likes = likes + 1 WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("❌ Error updating like:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json({ message: "Like updated successfully", result });
  });
});

// ✅ Create a new post
app.post("/api/create", (req, res) => {
  const username = req.body.userName;
  const title = req.body.title;
  const text = req.body.text;

  console.log("📩 Incoming Post:", { username, title, text });

  db.query(
    "INSERT INTO posts (title, post_text, user_name) VALUES (?, ?, ?)",
    [title, text, username],
    (err, result) => {
      if (err) {
        console.error("❌ Database insert error:", err);
        return res.status(500).json({ error: "Database insert error" });
      }

      console.log("✅ Post inserted:", result);
      res.status(200).json({ message: "Post created successfully", result });
    }
  );
});

// ✅ Start the server
app.listen(3002, () => {
  console.log("🚀 Server running on port 3002");
});































// const express = require('express');
// const db = require("./config/db")
// const app = express();
// // const mysql = require('mysql2');
// // const bodyParser = require('body-parser')
// // const cors = require('cors')

// // Define a simple route
// app.get('/', (req, res) => {
//   // res.send('Server is running successfully on port 3002 🚀');
//   db.query(
//     "INSERT INTO posts (title, post_text, user_name) VALUES ('My Blog 2', 'This is my very Third post!', 'Charlie')"
//   )
// });

// // Start the server
// app.listen(3002, () => {
//   console.log('running on port 3002');
// });