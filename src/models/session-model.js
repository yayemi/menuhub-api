import db from "../config/db.js";

// CRIAR SESSÃO
export async function create(userId, tokenHash, expiresAt) {
    const [result] = await db.execute(
        `INSERT INTO sessions
            (user_id, token_hash, expires_at)
        VALUES (?, ?, ?)`,
        [userId, tokenHash, expiresAt]
    );

    return result.insertId;
}

// BUSCAR SESSÃO ATIVA PELO HASH DO TOKEN
export async function findActiveByTokenHash(tokenHash) {
    const [sessions] = await db.execute(
        `SELECT
            s.id,
            s.user_id,
            s.expires_at,
            u.name,
            u.email,
            u.role
        FROM sessions s
        INNER JOIN users u
            ON s.user_id = u.id
        WHERE s.token_hash = ?
            AND s.revoked_at IS NULL
            AND s.expires_at > UTC_TIMESTAMP()
        LIMIT 1`,
        [tokenHash]
    );

    return sessions[0] || null;
}

// ENCERRAR SESSÃO
export async function revoke(tokenHash) {
    const [result] = await db.execute(
        `UPDATE sessions
        SET revoked_at = UTC_TIMESTAMP()
        WHERE token_hash = ?
            AND revoked_at IS NULL`,
        [tokenHash]
    );

    return result.affectedRows > 0;
}
