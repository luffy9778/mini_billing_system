const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Access token required", 401));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    if (decoded.tokenType !== "access" || !decoded.sub) {
      return next(new AppError("Invalid access token", 401));
    }

    req.userId = decoded.sub;

    next();
  } catch (error) {
    return next(new AppError("Invalid or expired access token", 401));
  }
};

module.exports = authenticate;
