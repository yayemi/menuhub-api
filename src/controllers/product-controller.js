import * as productModel from "../models/product-model.js";
import { sendJson, HttpError } from "../utils/http.js";

// LISTAR PRODUTOS
export async function getProducts(req, res, url) {
    const categoryId = url.searchParams.get("category_id");
    const search = url.searchParams.get("search");
    const available = url.searchParams.get("available");

    if (categoryId && (!Number.isInteger(Number(categoryId)) || Number(categoryId) <= 0)) {
        throw new HttpError(400, "Invalid category_id.");
    }

    if (available !== null && !["true", "false"].includes(available)) {
        throw new HttpError(400, "The available filter must be true or false.");
    }

    const filters = {
        category_id: categoryId || undefined,
        search: search || undefined,
        available: available === null ? undefined : available === "true"
    };

    const products = await productModel.findAll(filters);

    sendJson(res, 200, {
        success: true,
        data: products
    });
}

// BUSCAR PRODUTO POR ID
export async function getProductById(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid product ID.");
    }

    const product = await productModel.findById(id);

    if (!product) {
        throw new HttpError(404, "Product not found.");
    }

    sendJson(res, 200, {
        success: true,
        data: product
    });
}

// CADASTRAR PRODUTO
export async function createProduct(req, res) {
    const product = req.body;

    validateProduct(product);

    const newProduct = await productModel.create(product);

    sendJson(res, 201, {
        success: true,
        message: "Product created successfully.",
        data: newProduct
    });
}

// ATUALIZAR PRODUTO
export async function updateProduct(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid product ID.");
    }

    const product = req.body;

    validateProduct(product);

    const updatedProduct = await productModel.update(id, product);

    if (!updatedProduct) {
        throw new HttpError(404, "Product not found.");
    }

    sendJson(res, 200, {
        success: true,
        message: "Product updated successfully.",
        data: updatedProduct
    });
}

// EXCLUIR PRODUTO
export async function deleteProduct(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid product ID.");
    }

    const deleted = await productModel.remove(id);

    if (!deleted) {
        throw new HttpError(404, "Product not found.");
    }

    res.writeHead(204);
    res.end();
}

// LISTAR PRODUTOS COM CATEGORIA (JOIN)
export async function getProductsWithCategory(req, res) {
    const products = await productModel.findAllWithCategory();

    sendJson(res, 200, {
        success: true,
        data: products
    });
}

// VALIDAR DADOS DO PRODUTO
function validateProduct(product) {
    if (!product || typeof product !== "object" || Array.isArray(product)) {
        throw new HttpError(400, "Invalid product data.");
    }

    const {
        category_id,
        name,
        price,
        description,
        image_url,
        is_available
    } = product;

    if (!Number.isInteger(category_id) || category_id <= 0) {
        throw new HttpError(400, "A valid category_id is required.");
    }

    if (typeof name !== "string" || !name.trim()) {
        throw new HttpError(400, "Product name is required.");
    }

    if (name.trim().length > 150) {
        throw new HttpError(400, "Product name must have at most 150 characters.");
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
        throw new HttpError(400, "Price must be a valid non-negative number.");
    }

    if (description !== undefined && description !== null && typeof description !== "string") {
        throw new HttpError(400, "Description must be a string.");
    }

    if (image_url !== undefined && image_url !== null && typeof image_url !== "string") {
        throw new HttpError(400, "Image URL must be a string.");
    }

    if (is_available !== undefined && typeof is_available !== "boolean") {
        throw new HttpError(400, "is_available must be true or false.");
    }
}
