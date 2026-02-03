"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAdmin = exports.updateAdmin = exports.getAdmins = exports.createAdmin = void 0;
const db_1 = __importDefault(require("../db"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const ADMIN_ROLE_ID = 2; // confirmed from common system roles
const createAdmin = async (data) => {
    const hashedPassword = await bcrypt_1.default.hash(data.password, 10);
    const result = await db_1.default.query(`INSERT INTO users 
     (name, email, password, role_id, is_super_admin, college_id, department_id) 
     VALUES ($1, $2, $3, $4, false, $5, $6) 
     RETURNING id, name, email, college_id, department_id`, [
        data.name,
        data.email,
        hashedPassword,
        ADMIN_ROLE_ID,
        data.college_id,
        data.department_id
    ]);
    return result.rows[0];
};
exports.createAdmin = createAdmin;
const getAdmins = async () => {
    const result = await db_1.default.query(`SELECT id, name, email, college_id, department_id 
     FROM users 
     WHERE role_id = $1 AND is_super_admin = false`, [ADMIN_ROLE_ID]);
    return result.rows;
};
exports.getAdmins = getAdmins;
const updateAdmin = async (id, data) => {
    const result = await db_1.default.query(`UPDATE users 
     SET name=$1, email=$2, college_id=$3, department_id=$4 
     WHERE id=$5 AND is_super_admin=false
     RETURNING id, name, email, college_id, department_id`, [
        data.name,
        data.email,
        data.college_id,
        data.department_id,
        id
    ]);
    return result.rows[0];
};
exports.updateAdmin = updateAdmin;
const deleteAdmin = async (id) => {
    await db_1.default.query(`DELETE FROM users 
     WHERE id=$1 AND is_super_admin=false`, [id]);
};
exports.deleteAdmin = deleteAdmin;
//# sourceMappingURL=admin.service.js.map