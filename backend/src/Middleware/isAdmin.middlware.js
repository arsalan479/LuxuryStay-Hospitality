import jwt from "jsonwebtoken";

export const isAdmin = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "token is not found",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({
        message: "Access Denied. Admin use Only",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
