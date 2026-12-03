import { createAdmin } from "../services/admin.service.js";

export const registerAdmin = async (req, res, next) => {
  try {
    const admin = await createAdmin(req.body);

    return res.status(201).json({
      success: true,
      message: "Admin created successfully",
      data: {
        admin,
      },
    });
  } catch (error) {
    next(error);
  }
};