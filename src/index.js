"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const superAdmin_routes_js_1 = __importDefault(require("./routes/superAdmin.routes.js"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Mock middleware to simulate authenticated user for testing
// In a real app, this would be handled by a JWT/Auth middleware
app.use((req, res, next) => {
    req.user = { id: 1, is_super_admin: true }; // Simulating Super Admin login
    next();
});
app.use("/superadmin", superAdmin_routes_js_1.default);
app.get("/", (req, res) => {
    res.send("Super Admin API is running...");
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map