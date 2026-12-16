const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const mongoose = require("mongoose");

const User = require("../models/user.model");
const AppError = require("../utils/AppError");

const ACCESS_TOKEN_EXPIRES_IN = process.env.ACCESS_TOKEN_EXPIRES_IN || "15m";

const REFRESH_TOKEN_EXPIRES_IN = process.env.REFRESH_TOKEN_EXPIRES_IN || "7d";

const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

const generateTokens = (userId, sessionId) => {
  const accessToken = jwt.sign(
    {
      sub: userId.toString(),
      tokenType: "access",
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    },
  );

  const refreshToken = jwt.sign(
    {
      sub: userId.toString(),
      sid: sessionId.toString(),
      tokenType: "refresh",
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: REFRESH_TOKEN_EXPIRES_IN,
    },
  );

  const decoded = jwt.decode(refreshToken);

  return {
    accessToken,
    refreshToken,
    refreshTokenExpiresAt: new Date(decoded.exp * 1000),
  };
};

// Login
const userLogin = async ({ email, password }) => {
  const user = await User.findOne({
    email: email.toLowerCase().trim(),
  }).select("+password");

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  const sessionId = new mongoose.Types.ObjectId();

  const { accessToken, refreshToken, refreshTokenExpiresAt } = generateTokens(
    user._id,
    sessionId,
  );

  const refreshTokenHash = hashToken(refreshToken);

  // Remove expired sessions belonging to this user
  await User.updateOne(
    { _id: user._id },
    {
      $pull: {
        sessions: {
          expiresAt: { $lte: new Date() },
        },
      },
    },
  );

  await User.updateOne(
    { _id: user._id },
    {
      $push: {
        sessions: {
          _id: sessionId,
          refreshTokenHash,
          expiresAt: refreshTokenExpiresAt,
        },
      },
    },
  );

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};

const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    throw new AppError("Refresh token required", 401);
  }

  let decoded;

  try {
    decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
  } catch (error) {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  if (decoded.tokenType !== "refresh" || !decoded.sub || !decoded.sid) {
    throw new AppError("Invalid refresh token", 401);
  }

  const oldTokenHash = hashToken(refreshToken);
  const now = new Date();

  // Generate replacement tokens for the same session
  const {
    accessToken,
    refreshToken: newRefreshToken,
    refreshTokenExpiresAt,
  } = generateTokens(decoded.sub, decoded.sid);

  // Find the valid session and update its refresh token atomically
  const user = await User.findOneAndUpdate(
    {
      _id: decoded.sub,
      sessions: {
        $elemMatch: {
          _id: decoded.sid,
          refreshTokenHash: oldTokenHash,
          expiresAt: { $gt: now },
        },
      },
    },
    {
      $set: {
        "sessions.$.refreshTokenHash": hashToken(newRefreshToken),
        "sessions.$.expiresAt": refreshTokenExpiresAt,
      },
    },
    {
      new: true,
    },
  ).select("name email");

  if (!user) {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  return {
    accessToken,
    refreshToken: newRefreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};

const userLogout = async (refreshToken) => {
  if (!refreshToken) {
    return true;
  }

  const tokenHash = hashToken(refreshToken);

  await User.updateOne(
    {
      "sessions.refreshTokenHash": tokenHash,
    },
    {
      $pull: {
        sessions: {
          refreshTokenHash: tokenHash,
        },
      },
    },
  );

  return true;
};

module.exports = {
  userLogin,
  refreshAccessToken,
  userLogout,
};
