const jwt = require("jsonwebtoken");

// Verify JWT token from Authorization header and attach user id to req
const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Export format: "Bearer <token>"
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Not authorized, token missing"});
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach logged-in user's id so controllers know who owns the data
        req.userId = decoded.id;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Not authorized, token invalid or expired" });
    }
};

module.exports = { protect };