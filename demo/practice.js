const express = require('express');
const { body, validationResult } = require('express-validator');

const app = express();

// Middleware for form data
app.use(express.urlencoded({ extended: false }));

// Serve HTML form
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// POST route
app.post('/register',
  body('username').notEmpty().withMessage('Username required'),
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 5 }).withMessage('Password too short'),

  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array());
    }

    res.send('Registration Successful');
  }
);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
