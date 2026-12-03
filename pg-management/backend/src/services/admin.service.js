import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const createAdmin = async (adminData) => {
  const { fullName, email, password } = adminData;

  const normalizedEmail = email.trim().toLowerCase();

  const existingAdmin = await Admin.findOne({
    email: normalizedEmail,
  });

  if (existingAdmin) {
    throw createError("An admin with this email already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  try {
    const admin = await Admin.create({
      fullName,
      email: normalizedEmail,
      password: hashedPassword,

      // Regular admins cannot assign their own role.
      role: "admin",
    });

    return {
      id: admin._id,
      fullName: admin.fullName,
      email: admin.email,
      role: admin.role,
    };
  } catch (error) {
    // Handles duplicate email attempts, including concurrent requests.
    if (error.code === 11000) {
      throw createError("An admin with this email already exists", 409);
    }

    throw error;
  }
};