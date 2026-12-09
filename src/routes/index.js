import {
    sendJson,
    readJsonBody
} from "../utils/http.js";
import { productRoutes } from "./product-routes.js";
import { authRoutes } from "./auth-routes.js";
import {
    authenticate,
    requireAdmin
} from "../security/auth.js";

const routes = [
    {
        method: "GET",
        path: "/",
        handler: async (req, res) => {
            sendJson(res, 200, {
                success: true,
                message: "Welcome to MenuHub API!",
                version: "1.0.0"
            });
        }
    },

    ...productRoutes,
    ...authRoutes
];

function matchPath(routePath, requestPath) {
    const routeParts = routePath.split("/").filter(Boolean);
    const requestParts = requestPath.split("/").filter(Boolean);

    if (routeParts.length !== requestParts.length) {
        return null;
    }

    const params = {};

    for (let i = 0; i < routeParts.length; i++) {
        const routePart = routeParts[i];
        const requestPart = requestParts[i];

        if (routePart.startsWith(":")) {
            params[routePart.slice(1)] = requestPart;
        } else if (routePart !== requestPart) {
            return null;
        }
    }

    return params;
}

export async function handleRoutes(req, res) {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const requestPath = url.pathname;

    const matchingRoutes = routes
        .map((route) => ({
            route,
            params: matchPath(route.path, requestPath)
        }))
        .filter((item) => item.params !== null);

    if (matchingRoutes.length === 0) {
        sendJson(res, 404, {
            success: false,
            error: {
                message: "Route not found."
            }
        });

        return;
    }

    const matchedRoute = matchingRoutes.find(
        (item) => item.route.method === req.method
    );

    if (!matchedRoute) {
        const allowedMethods = [
            ...new Set(matchingRoutes.map((item) => item.route.method))
        ];

        sendJson(
            res,
            405,
            {
                success: false,
                error: {
                    message: "Method not allowed."
                }
            },
            {
                Allow: allowedMethods.join(", ")
            }
        );

        return;
    }

   req.params = matchedRoute.params;

// AUTENTICAÇÃO E AUTORIZAÇÃO
if (matchedRoute.route.adminOnly) {
    await authenticate(req);
    requireAdmin(req);
}

// LEITURA DO CORPO DA REQUISIÇÃO
if (["POST", "PUT", "PATCH"].includes(req.method)) {
    req.body = await readJsonBody(req);
}

// EXECUTAR ROTA
await matchedRoute.route.handler(req, res, url);
}
