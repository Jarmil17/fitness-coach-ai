const jwt = require("jsonwebtoken");

const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const authMiddleware = asyncHandler(async (req, res, next) => {
  if (process.env.USE_MOCK_DB === "true") {
    // Inject a Mock User to bypass database reliance
    req.user = {
      _id: "mock_user_id_001",
      name: "Mock User",
      email: "mockuser@example.com",
      createdAt: new Date(),
    };
    return next();
  }

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new ApiError(401, "Authorization token is required");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      throw new ApiError(401, "User associated with this token no longer exists");
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(401, "Invalid or expired token");
  }
});

module.exports = authMiddleware;
