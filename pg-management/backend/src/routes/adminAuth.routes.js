
import express from "express";

import { adminLogin } from "../controllers/adminAuth.controller.js";
import { adminLoginSchema } from "../validators/admin.validator.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/login",
  validate(adminLoginSchema),
  adminLogin
);

export default router;
