export function sendJson(res, statusCode, data, headers = {}) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
        ...headers
    });

    res.end(JSON.stringify(data));
}

export class HttpError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}

export function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";
        let exceededLimit = false;

        req.on("data", (chunk) => {
            if (exceededLimit) return;

            body += chunk;

            if (Buffer.byteLength(body, "utf8") > 1024 * 1024) {
                exceededLimit = true;
                reject(new HttpError(413, "Request body too large."));
            }
        });

        req.on("end", () => {
            if (exceededLimit) return;

            if (!body.trim()) {
                resolve({});
                return;
            }

            try {
                resolve(JSON.parse(body));
            } catch {
                reject(new HttpError(400, "Invalid JSON body."));
            }
        });

        req.on("error", reject);
    });
}
