
import express from "express";

import { createResident } from "../controllers/resident.controller.js";
import { residentRegistrationSchema } from "../validators/resident.validator.js";
import validate from "../middlewares/validate.middleware.js";
import adminAuth from "../middlewares/adminAuth.middleware.js";
import authorizeRoles from "../middlewares/authorizeRoles.middleware.js";

const router = express.Router();

// Only authenticated admins can register residents.
router.post(
  "/",
  adminAuth,
  authorizeRoles("super_admin", "admin"),
  validate(residentRegistrationSchema),
  createResident
);

export default router;
