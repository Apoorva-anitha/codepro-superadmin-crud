import type { Request, Response } from "express";
import * as AdminService from "../services/admin.service.js";

export const createAdmin = async (req: Request, res: Response) => {
    try {
        const admin = await AdminService.createAdmin(req.body);
        res.status(201).json({
            success: true,
            data: admin,
            message: "Admin created successfully"
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

export const getAdmins = async (req: Request, res: Response) => {
    try {
        const admins = await AdminService.getAdmins();
        res.json({
            success: true,
            data: admins
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

export const updateAdmin = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const updated = await AdminService.updateAdmin(id, req.body);
        res.json({
            success: true,
            data: updated,
            message: "Admin updated successfully"
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

export const deleteAdmin = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        await AdminService.deleteAdmin(id);
        res.json({
            success: true,
            message: "Admin deleted successfully"
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
