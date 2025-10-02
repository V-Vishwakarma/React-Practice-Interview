const { ensureAuth } = require('../Middlewares/Auth');

const router = require('express').Router();

router.get('/', ensureAuth, (req, res) => {
    console.log(`User info from token:`, req.user);
    
    res.status(200).json([
        { name: "Product 1", price: 1000 },
        { name: "Product 2", price: 2000 },
        { name: "Product 3", price: 3000 },
        { name: "Product 4", price: 4000 },
        { name: "Product 5", price: 5000 },
    ])
})

module.exports = router;
