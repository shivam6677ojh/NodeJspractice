const express = require('express');
const router = express.Router();
const app = express();

const userRoutes = require('./routes/user.js');
const productRoutes = require('./routes/products.js');

router.get('/', (req, res) => {
    res.send('Welcome to the Home Page');
});
router.use('/users', userRoutes);
router.use('/products', productRoutes);

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


module.exports = router;