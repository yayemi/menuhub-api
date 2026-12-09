import db from "../config/db.js";

// BUSCAR USUÁRIO PELO E-MAIL
export async function findByEmail(email) {
    const [users] = await db.execute(
        `SELECT
            id,
            name,
            email,
            password_hash,
            role
        FROM users
        WHERE email = ?`,
        [email]
    );

    return users[0] || null;
}

// BUSCAR USUÁRIO PELO ID
export async function findById(id) {
    const [users] = await db.execute(
        `SELECT
            id,
            name,
            email,
            role,
            created_at,
            updated_at
        FROM users
        WHERE id = ?`,
        [id]
    );

    return users[0] || null;
}

// CADASTRAR USUÁRIO
export async function create(user) {
    const { name, email, password_hash } = user;

    const [result] = await db.execute(
        `INSERT INTO users
            (name, email, password_hash, role)
        VALUES (?, ?, ?, ?)`,
        [name, email, password_hash, "user"]
    );

    return findById(result.insertId);
}
