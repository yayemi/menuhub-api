import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductsWithCategory
} from "../controllers/product-controller.js";

export const productRoutes = [
    {
        method: "GET",
        path: "/products",
        handler: getProducts
    },
    {
        method: "GET",
        path: "/products/details",
        handler: getProductsWithCategory
    },
    {
        method: "GET",
        path: "/products/:id",
        handler: getProductById
    },
    {
        method: "POST",
        path: "/products",
        handler: createProduct,
        adminOnly: true
    },
    {
        method: "PUT",
        path: "/products/:id",
        handler: updateProduct,
        adminOnly: true
    },
    {
        method: "DELETE",
        path: "/products/:id",
        handler: deleteProduct,
        adminOnly: true
    }
];
