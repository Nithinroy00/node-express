
const registerUser = require('./Registration');
const os = require('os');
const fs = require('fs');
const express = require('express');

function sayHello() {
    console.log("hello, from Node js");
}

sayHello();
/*
registerUser.CheckForUser()
registerUser.registerUser()

console.log(os.platform());

fs.writeFile('./sample.txt', 'testing fs module',(err) => {
    if(err)
    {
        console.log("error occures");
        return
    }
    console.log("filed created successfully");
}) 



fs.readFile('./sample.txt', 'utf8',(err, data) => {
    if(err)
    {
        console.log("error occures");
        return
    }
    console.log("data in file: ", data);
})
*/

const app = express();

app.get('/',(req,res) => {
    console.log(req);
    res.send("hey, welcome to the server")
})
app.get('/saybye', (req,res) => {
    res.send("okay bye")
})

app.post('/saybye', (req,res) => {
    res.send("posted")
})

app.post('/postuserdetails', (req,res) => {
    res.send("post user details")
})

app.put('/updateuserdetails',(req,res) => {
    res.send("updated")
})

app.delete('/deleteuserdetails',(req,res) => {
    res.send("deleted")
})

app.listen(3000, () => {
    console.log("your server is running");
})

