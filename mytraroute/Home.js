const expess = require('express');

const router = expess.Router();
const app = expess();

app.get('/', (req,res) => {
    res.send('Welcome to Home page');
})