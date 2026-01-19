const express = require('express');
const { body, validationResult } = require('express-validator');   
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.get("/", (req,res) => {
    console.log("I am here");
})


app.post("/register", [
    body("username").notEmpty().withMessage("Username is required"),,
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
] , (req,res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    res.send("Registration successful");
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});