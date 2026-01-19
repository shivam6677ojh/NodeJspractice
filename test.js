const express = require('express');

const app = express();

app.use(express.json());

app.get("/", (req,res) => {
    res.send("<h1>Welcome to Express Server</h1>");
})

const users = [
    {id: 1, name: "Shivam"},
    {id: 2, name: "John"},
]

app.get("/users", (req,res) => {
    res.json(users);
})


app.post("/users", (req,res) => {
    const newuser = req.body;
    users.push(newuser);
    res.status(201).json(newuser);
});

app.listen(3000 ,() => {
    console.log(`server is running on http://localhost:3000`);
})
