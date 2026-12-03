import express from "express";

import { registerAdmin } from "../controllers/admin.controller.js";
import { createAdminSchema } from "../validators/admin.validator.js";

import validate from "../middlewares/validate.middleware.js";
import adminAuth from "../middlewares/adminAuth.middleware.js";
import authorizeRoles from "../middlewares/authorizeRoles.middleware.js";

const router = express.Router();

// Only Super Admin can create new admins.
router.post(
  "/",
  adminAuth,
  authorizeRoles("super_admin"),
  validate(createAdminSchema),
  registerAdmin
);

export default router;