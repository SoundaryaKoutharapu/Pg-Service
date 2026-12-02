
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import Admin from "../models/Admin.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const loginAdmin = async ({ email, password }) => {
  // Find the admin and explicitly include the hidden password field.
  const admin = await Admin.findOne({
    email: email.toLowerCase(),
    isActive: true,
  }).select("+password");

  // Use a generic message to avoid revealing whether an email exists.
  if (!admin) {
    throw createError("Invalid email or password", 401);
  }

  // Compare the entered password with the stored bcrypt hash.
  const isPasswordValid = await bcrypt.compare(
    password,
    admin.password
  );

  if (!isPasswordValid) {
    throw createError("Invalid email or password", 401);
  }

  // Generate a signed JWT.
  const token = jwt.sign(
    {
      role: admin.role,
    },
    process.env.JWT_SECRET,
    {
      subject: admin._id.toString(),
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }
  );

  // Return safe admin details and the token.
  return {
    token,
    admin: {
      id: admin._id,
      fullName: admin.fullName,
      email: admin.email,
      role: admin.role,
    },
  };
};
