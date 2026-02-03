import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import superAdminRoutes from "./routes/superAdmin.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock middleware to simulate authenticated user for testing
// In a real app, this would be handled by a JWT/Auth middleware
app.use((req: any, res, next) => {
    req.user = { id: 1, is_super_admin: true }; // Simulating Super Admin login
    next();
});

app.use("/superadmin", superAdminRoutes);

app.get("/", (req, res) => {
    res.send("Super Admin API is running...");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
