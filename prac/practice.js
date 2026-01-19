const express = require("express");
const app = express();

const {body, validationResult} = require("express-validator");


app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.use(express.json());


app.get("/", (req,res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/register", [

  body("name").isLength({ min: 3 }).withMessage("Name must be at least 3 characters long"),
  body("email").isEmail().withMessage("Invalid email address"),
  body("password").isLength({ min: 5 }).withMessage("Password must be at least 5 characters long")
],  (req,res) => {
   const errors = validationResult(req);

     if(!errors.isEmpty()){
    return res.status(400).json({ errors: errors.array().map(err => err.msg) });
     }

     // If validation passes, send a success response
     res.status(200).json({ message: "Registration successful", data: req.body });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});