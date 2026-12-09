import { sendJson } from "./http.js";

export function handleError(res, error) {
    console.error(error);

    if (res.headersSent) {
        res.destroy();
        return;
    }

    const statusCode = error.statusCode || 500;

    const message = statusCode >= 500
        ? "Internal server error."
        : error.message;

    sendJson(res, statusCode, {
        success: false,
        error: {
            message
        }
    });
}
