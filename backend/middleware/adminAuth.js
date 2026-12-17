import jwt from "jsonwebtoken";

const adminAuthMiddleware = async (req, res, next) => {
    const authHeader = req.headers.token || req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ success: false, message: "Admin authorization required" });
    }

    const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "admin") {
            return res.status(403).json({ success: false, message: "Forbidden: Admin access required" });
        }
        req.admin = decoded;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ success: false, message: "Invalid or expired admin token" });
    }
};

export default adminAuthMiddleware;
