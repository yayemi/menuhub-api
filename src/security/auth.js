import crypto from "node:crypto";

import * as sessionModel from "../models/session-model.js";
import { HttpError } from "../utils/http.js";

// GERAR HASH SHA-256 DO TOKEN
function hashToken(token) {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

// AUTENTICAR USUÁRIO
export async function authenticate(req) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
        throw new HttpError(401, "Authentication token is required.");
    }

    const token = authorization.slice(7).trim();

    if (!token) {
        throw new HttpError(401, "Invalid authentication token.");
    }

    const tokenHash = hashToken(token);

    const session = await sessionModel.findActiveByTokenHash(tokenHash);

    if (!session) {
        throw new HttpError(401, "Invalid or expired session.");
    }

    req.user = {
        id: session.user_id,
        name: session.name,
        email: session.email,
        role: session.role
    };

    return req.user;
}

// VERIFICAR SE O USUÁRIO É ADMINISTRADOR
export function requireAdmin(req) {
    if (!req.user) {
        throw new HttpError(401, "Authentication required.");
    }

    if (req.user.role !== "admin") {
        throw new HttpError(403, "Administrator permission required.");
    }
}
