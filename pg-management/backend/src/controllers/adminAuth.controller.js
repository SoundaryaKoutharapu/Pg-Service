
import { loginAdmin } from "../services/adminAuth.service.js";

export const adminLogin = async (req, res, next) => {
  try {
    const { token, admin } = await loginAdmin(req.body);

    res.cookie("pg_admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      data: { admin },
    });
  } catch (error) {
    next(error);
  }
};

// Get the currently authenticated admin.
export const getCurrentAdmin = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Admin profile fetched successfully",
    data: {
      admin: req.admin,
    },
  });
};


export const adminLogout = (req, res) => {
  res.clearCookie("pg_admin_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Admin logged out successfully",
  });
};

