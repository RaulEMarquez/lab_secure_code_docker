const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const HOST = "127.0.0.1";

function sendJson(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
    });

    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://${HOST}:${PORT}`);
    const pathname = decodeURIComponent(url.pathname);
    const parts = pathname.split("/").filter(Boolean);

    // ---------------- API ----------------

    if (req.method === "POST" && pathname === "/api/serve") {

        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", async () => {

            try {
                const referer = req.headers.referer;
                const data = JSON.parse(body || "{}");

                // Proyecto enviado por el frontend
                const project = new URL(referer).pathname.split("/")[1];
                console.log('pro', project)
                // Cargar dinámicamente el handler
                const handler = require(`./handler/${project}.js`);

                const result = await handler(data);

                sendJson(res, 200, result);

            } catch (error) {

                sendJson(res, 500, {
                    ok: false,
                    message: error.message
                });

            }

        });

        return;
    }

    // ---------------- Archivos ----------------

    let filePath;
    if (parts.length === 0) {
      filePath = path.join(__dirname, "index.html");
    } else {
        const project = parts[0];
        const file = parts.slice(1).join("/") || "index.html";
        filePath = path.join(__dirname, project, file);
    }


    fs.readFile(filePath, (err, content) => {

        if (err) {
            res.writeHead(404);
            return res.end("No encontrado");
        }

        res.end(content);

    });

});

server.listen(PORT, HOST, () => {
    console.log(`Servidor iniciado en http://${HOST}:${PORT}`);
});