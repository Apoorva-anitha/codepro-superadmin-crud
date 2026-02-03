import { Router } from "express";
import {
    createAdmin,
    getAdmins,
    updateAdmin,
    deleteAdmin
} from "../controllers/superAdmin.controller.js";
import { isSuperAdmin } from "../middleware/isSuperAdmin.js";

const router = Router();

// All routes are protected by isSuperAdmin middleware
router.post("/admins", isSuperAdmin, createAdmin);
router.get("/admins", isSuperAdmin, getAdmins);
router.put("/admins/:id", isSuperAdmin, updateAdmin);
router.delete("/admins/:id", isSuperAdmin, deleteAdmin);

export default router;
