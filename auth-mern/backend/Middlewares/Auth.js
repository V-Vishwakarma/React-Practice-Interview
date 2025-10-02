const jwt = require('jsonwebtoken');

const ensureAuth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({
            message: 'unauthorized, JWT token is required',
        })
    }
    try {
        const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);
        req.user = decoded; // Attach decoded token data to request object
        next(); // Proceed to the next middleware or route handler
    } catch (err) {
        return res.status(401).json({
            message: 'unauthorized, invalid JWT token expired or wrong',
        })
    }
}

module.exports = {
    ensureAuth
}