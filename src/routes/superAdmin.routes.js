"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const superAdmin_controller_js_1 = require("../controllers/superAdmin.controller.js");
const isSuperAdmin_js_1 = require("../middleware/isSuperAdmin.js");
const router = (0, express_1.Router)();
// All routes are protected by isSuperAdmin middleware
router.post("/admins", isSuperAdmin_js_1.isSuperAdmin, superAdmin_controller_js_1.createAdmin);
router.get("/admins", isSuperAdmin_js_1.isSuperAdmin, superAdmin_controller_js_1.getAdmins);
router.put("/admins/:id", isSuperAdmin_js_1.isSuperAdmin, superAdmin_controller_js_1.updateAdmin);
router.delete("/admins/:id", isSuperAdmin_js_1.isSuperAdmin, superAdmin_controller_js_1.deleteAdmin);
exports.default = router;
//# sourceMappingURL=superAdmin.routes.js.map