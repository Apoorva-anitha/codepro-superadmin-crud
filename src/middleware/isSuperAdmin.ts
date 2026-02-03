import type { Request, Response, NextFunction } from "express";

export const isSuperAdmin = (req: any, res: Response, next: NextFunction) => {
    if (!req.user || req.user.is_super_admin !== true) {
        return res.status(403).json({
            success: false,
            message: "Only Super Admin can access this"
        });
    }
    next();
};
