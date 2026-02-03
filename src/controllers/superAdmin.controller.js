"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAdmin = exports.updateAdmin = exports.getAdmins = exports.createAdmin = void 0;
const AdminService = __importStar(require("../services/admin.service.js"));
const createAdmin = async (req, res) => {
    try {
        const admin = await AdminService.createAdmin(req.body);
        res.status(201).json({
            success: true,
            data: admin,
            message: "Admin created successfully"
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
exports.createAdmin = createAdmin;
const getAdmins = async (req, res) => {
    try {
        const admins = await AdminService.getAdmins();
        res.json({
            success: true,
            data: admins
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
exports.getAdmins = getAdmins;
const updateAdmin = async (req, res) => {
    try {
        const id = req.params.id;
        const updated = await AdminService.updateAdmin(id, req.body);
        res.json({
            success: true,
            data: updated,
            message: "Admin updated successfully"
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
exports.updateAdmin = updateAdmin;
const deleteAdmin = async (req, res) => {
    try {
        const id = req.params.id;
        await AdminService.deleteAdmin(id);
        res.json({
            success: true,
            message: "Admin deleted successfully"
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
exports.deleteAdmin = deleteAdmin;
//# sourceMappingURL=superAdmin.controller.js.map