const express = require('express');

const {body, validationResult} = require('express-validator');

const router = express.Router();

const app = express();


app.use(express.json());
app.use(express.urlencoded({extended: false}));

// form route
app.get('/', (req, res) => {
    res.send(`
        <form method="POST" action="/submit">
            <input type="text" name="username" placeholder="Username" />
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required /> 
            <button type="submit">Submit</button>
        </form>
    `);
});

// validation middleware
app.post('/submit',
    body('username').isLength({min: 5}).withMessage('Username must be at least 5 characters long'),
    body('email').isEmail().withMessage('Enter a valid email address'),
    body('password').isLength({min: 8}).withMessage('Password must be at least 8 characters long'),
    // handle the request
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()});
        }
        res.send('Form submitted successfully!');
    }
);

// start the server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});

module.exports = router;