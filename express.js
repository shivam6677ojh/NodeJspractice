const exprees = require('express');

const app = exprees();

app.get('/', (req,res)  => {
    res.send('Welcome to the Home Page');
})


app.listen(3400, () => {
    console.log('Server is running at http://localhost:3400');
});