"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isSuperAdmin = void 0;
const isSuperAdmin = (req, res, next) => {
    if (!req.user || req.user.is_super_admin !== true) {
        return res.status(403).json({
            success: false,
            message: "Only Super Admin can access this"
        });
    }
    next();
};
exports.isSuperAdmin = isSuperAdmin;
//# sourceMappingURL=isSuperAdmin.js.map