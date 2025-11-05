const mysql = require('mysql2');


const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password: "admin",
    database:"cruddatabase"
})



module.exports = db


