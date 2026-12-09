import {
    register,
    login
} from "../controllers/auth-controller.js";

export const authRoutes = [
    {
        method: "POST",
        path: "/auth/register",
        handler: register
    },
    {
        method: "POST",
        path: "/auth/login",
        handler: login
    }
];
