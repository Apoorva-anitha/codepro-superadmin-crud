import db from "../db/index.js";
import bcrypt from "bcrypt";

const ADMIN_ROLE_ID = 2; // confirmed from common system roles

export const createAdmin = async (data: any) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const result = await db.query(
        `INSERT INTO users 
     (name, email, password, role_id, is_super_admin, college_id, department_id) 
     VALUES ($1, $2, $3, $4, false, $5, $6) 
     RETURNING id, name, email, college_id, department_id`,
        [
            data.name,
            data.email,
            hashedPassword,
            ADMIN_ROLE_ID,
            data.college_id,
            data.department_id
        ]
    );

    return result.rows[0];
};

export const getAdmins = async () => {
    const result = await db.query(
        `SELECT id, name, email, college_id, department_id 
     FROM users 
     WHERE role_id = $1 AND is_super_admin = false`,
        [ADMIN_ROLE_ID]
    );

    return result.rows;
};

export const updateAdmin = async (id: string, data: any) => {
    const result = await db.query(
        `UPDATE users 
     SET name=$1, email=$2, college_id=$3, department_id=$4 
     WHERE id=$5 AND is_super_admin=false
     RETURNING id, name, email, college_id, department_id`,
        [
            data.name,
            data.email,
            data.college_id,
            data.department_id,
            id
        ]
    );
    return result.rows[0];
};

export const deleteAdmin = async (id: string) => {
    await db.query(
        `DELETE FROM users 
     WHERE id=$1 AND is_super_admin=false`,
        [id]
    );
};
