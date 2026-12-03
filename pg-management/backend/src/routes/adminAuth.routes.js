
import express from "express";
import {
  adminLogin,
  getCurrentAdmin,
  adminLogout,
} from "../controllers/adminAuth.controller.js";


import { adminLoginSchema } from "../validators/admin.validator.js";
import validate from "../middlewares/validate.middleware.js";
import adminAuth from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

// Public login route.
router.post(
  "/login",
  validate(adminLoginSchema),
  adminLogin
);

// Protected profile route.
router.get("/me", adminAuth, getCurrentAdmin);

router.post("/logout", adminAuth, adminLogout);

export default router;
