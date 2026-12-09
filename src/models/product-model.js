import db from "../config/db.js";

// LISTAR PRODUTOS COM FILTROS
export async function findAll(filters = {}) {
    let sql = `
        SELECT
            id,
            category_id,
            name,
            description,
            price,
            image_url,
            is_available,
            created_at,
            updated_at
        FROM products
    `;

    const conditions = [];
    const values = [];

    if (filters.category_id) {
        conditions.push("category_id = ?");
        values.push(filters.category_id);
    }

    if (filters.search) {
        conditions.push("name LIKE ?");
        values.push(`%${filters.search}%`);
    }

    if (filters.available !== undefined) {
        conditions.push("is_available = ?");
        values.push(filters.available);
    }

    if (conditions.length > 0) {
        sql += ` WHERE ${conditions.join(" AND ")}`;
    }

    sql += " ORDER BY id ASC";

    const [products] = await db.execute(sql, values);

    return products;
}

// BUSCAR PRODUTO POR ID
export async function findById(id) {
    const [products] = await db.execute(
        "SELECT * FROM products WHERE id = ?",
        [id]
    );

    return products[0] || null;
}

// CADASTRAR PRODUTO
export async function create(product) {
    const {
        category_id,
        name,
        description,
        price,
        image_url,
        is_available
    } = product;

    const [result] = await db.execute(
        `INSERT INTO products
        (category_id, name, description, price, image_url, is_available)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            category_id,
            name,
            description ?? null,
            price,
            image_url ?? null,
            is_available ?? true
        ]
    );

    return findById(result.insertId);
}

// ATUALIZAR PRODUTO
export async function update(id, product) {
    const {
        category_id,
        name,
        description,
        price,
        image_url,
        is_available
    } = product;

    const [result] = await db.execute(
        `UPDATE products
        SET
            category_id = ?,
            name = ?,
            description = ?,
            price = ?,
            image_url = ?,
            is_available = ?
        WHERE id = ?`,
        [
            category_id,
            name,
            description ?? null,
            price,
            image_url ?? null,
            is_available,
            id
        ]
    );

    if (result.affectedRows === 0) {
        return null;
    }

    return findById(id);
}

// EXCLUIR PRODUTO
export async function remove(id) {
    const [result] = await db.execute(
        "DELETE FROM products WHERE id = ?",
        [id]
    );

    return result.affectedRows > 0;
}

// LISTAR PRODUTOS COM SUAS CATEGORIAS (JOIN)
export async function findAllWithCategory() {
    const [products] = await db.execute(
        `SELECT
            p.id,
            p.name,
            p.description,
            p.price,
            p.is_available,
            c.name AS category
        FROM products p
        INNER JOIN categories c
            ON p.category_id = c.id
        ORDER BY p.id ASC`
    );

    return products;
}
