import bcrypt from "bcrypt";
import crypto from "node:crypto";

import * as userModel from "../models/user-model.js";
import * as sessionModel from "../models/session-model.js";

import { sendJson, HttpError } from "../utils/http.js";

// CONFIGURAÇÕES
const SALT_ROUNDS = 12;
const SESSION_DURATION_DAYS = 7;

// GERAR TOKEN SEGURO
function generateToken() {
    return crypto.randomBytes(32).toString("hex");
}

// GERAR HASH 
function hashToken(token) {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

// VALIDAR DADOS DE CADASTRO
function validateRegistration(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new HttpError(400, "Invalid registration data.");
    }

    const { name, email, password } = data;

    if (typeof name !== "string" || !name.trim()) {
        throw new HttpError(400, "Name is required.");
    }

    if (name.trim().length > 120) {
        throw new HttpError(400, "Name must have at most 120 characters.");
    }

    if (typeof email !== "string" || !email.trim()) {
        throw new HttpError(400, "Email is required.");
    }

    if (email.trim().length > 180) {
        throw new HttpError(400, "Email must have at most 180 characters.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        throw new HttpError(400, "Invalid email address.");
    }

    if (typeof password !== "string" || password.length < 8) {
        throw new HttpError(400, "Password must have at least 8 characters.");
    }
}

// CADASTRAR USUÁRIO
export async function register(req, res) {
    validateRegistration(req.body);

    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    const existingUser = await userModel.findByEmail(email);

    if (existingUser) {
        throw new HttpError(409, "Email is already registered.");
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await userModel.create({
        name,
        email,
        password_hash: passwordHash
    });

    sendJson(res, 201, {
        success: true,
        message: "User registered successfully.",
        data: user
    });
}

// FAZER LOGIN
export async function login(req, res) {
    if (
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body)
    ) {
        throw new HttpError(400, "Invalid login data.");
    }

    const { email, password } = req.body;

    if (typeof email !== "string" || !email.trim()) {
        throw new HttpError(400, "Email is required.");
    }

    if (typeof password !== "string" || !password) {
        throw new HttpError(400, "Password is required.");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await userModel.findByEmail(normalizedEmail);

    if (!user) {
        throw new HttpError(401, "Invalid email or password.");
    }

    const passwordMatches = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!passwordMatches) {
        throw new HttpError(401, "Invalid email or password.");
    }

    const token = generateToken();
    const tokenHash = hashToken(token);

    const expiresAt = new Date(
        Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000
    );

    await sessionModel.create(
        user.id,
        tokenHash,
        expiresAt
    );

    sendJson(res, 200, {
        success: true,
        message: "Login successful.",
        data: {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            token,
            expires_at: expiresAt
        }
    });
}
