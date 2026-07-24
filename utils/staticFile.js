const fs = require("fs");
const path = require("path");

const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
};

function serveStatic(request, response) {
    if (request.method !== "GET") {
        return false;
    }

    const url = new URL(request.url, "http://localhost");
    let requestPath = decodeURIComponent(url.pathname);

    if (requestPath === "/") {
        requestPath = "/index.html";
    }

    // /01_Validacion se convierte en
    // /01_Validacion/index.html
    if (!path.extname(requestPath)) {
        requestPath = path.join(requestPath, "index.html");
    }

    const publicPath = path.resolve(__dirname, "..", "public");

    const relativePath = requestPath.replace(/^[/\\]+/, "");

    const filePath = path.resolve(publicPath, relativePath);

    // Impide salir de public mediante ../
    if (
        filePath !== publicPath &&
        !filePath.startsWith(`${publicPath}${path.sep}`)
    ) {
        return false;
    }

    if (!fs.existsSync(filePath)) {
        return false;
    }

    const stats = fs.statSync(filePath);

    if (!stats.isFile()) {
        return false;
    }

    const extension = path.extname(filePath).toLowerCase();

    const contentType =
        contentTypes[extension] || "application/octet-stream";

    fs.readFile(filePath, (error, content) => {
        if (error) {
            response.writeHead(500, {
                "Content-Type": "application/json; charset=utf-8",
            });

            response.end(
                JSON.stringify({
                    ok: false,
                    message: "No fue posible leer el archivo",
                })
            );

            return;
        }

        response.writeHead(200, {
            "Content-Type": contentType,
        });

        response.end(content);
    });

    return true;
}

module.exports = {
    serveStatic,
};