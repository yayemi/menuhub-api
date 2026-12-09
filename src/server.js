import http from "node:http";

import db from "./config/db.js";
import { handleRoutes } from "./routes/index.js";
import { handleError } from "./utils/handle-error.js";

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
    try {
        await handleRoutes(req, res);
    } catch (error) {
        handleError(res, error);
    }
});

async function startServer() {
    try {
        await db.query("SELECT 1");

        console.log("MySQL conectado com sucesso!");

        server.listen(PORT, () => {
            console.log(`MenuHub API running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Não foi possível iniciar a API:", error.message);
        process.exitCode = 1;
    }
}

startServer();
