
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
      data: {
        admin,
      },
    });
  } catch (error) {
    next(error);
  }
};
