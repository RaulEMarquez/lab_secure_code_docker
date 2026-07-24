const http = require("http");

const { serveStatic } = require("./utils/staticFile");
const { readBody } = require("./utils/readBody");

const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

/*
 * Lista permitida de handlers.
 *
 * Evitamos hacer algo como:
 *
 * require(`./handler/${project}.js`)
 *
 * porque el cliente podría intentar cargar archivos no permitidos.
 */
const handlers = {
    "01_Validacion": require("./handler/01_Validacion"),
    "02_Sanitizacion": require("./handler/02_Sanitizacion"),
    "03_Informacion_Sensible": require(
        "./handler/03_Informacion_Sensible"
    ),
    "04_Minimos_Privilegios": require(
        "./handler/04_Minimos_Privilegios"
    ),
    "05_Autenticacion_Autorizacion": require(
        "./handler/05_Autenticacion_Autorizacion"
    ),
};

function sendJson(response, statusCode, data) {
    response.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
    });

    response.end(JSON.stringify(data));
}

async function handleApi(request, response) {
    const url = new URL(request.url, "http://localhost");

    if (
        request.method !== "POST" ||
        url.pathname !== "/api/serve"
    ) {
        return false;
    }

    try {
        const body = await readBody(request);

        const { project, data } = body;

        if (!project) {
            sendJson(response, 400, {
                ok: false,
                message: "Debes indicar el proyecto",
            });

            return true;
        }

        const selectedHandler = handlers[project];

        if (!selectedHandler) {
            sendJson(response, 404, {
                ok: false,
                message: "El handler solicitado no existe",
            });

            return true;
        }

        /*
         * Se espera que cada archivo de handler exporte
         * una función.
         */
        const result = await selectedHandler(data || {});

        sendJson(response, 200, {
            ok: true,
            data: result,
        });

        return true;
    } catch (error) {
        console.error("Error en la API:", error);

        sendJson(response, 400, {
            ok: false,
            message: error.message || "No fue posible procesar la petición",
        });

        return true;
    }
}

const server = http.createServer(async (request, response) => {
    console.log(request.method, request.url);

    // 1. Revisar si es una llamada a la API
    const apiHandled = await handleApi(request, response);

    if (apiHandled) {
        return;
    }

    // 2. Revisar si es un archivo o página pública
    if (serveStatic(request, response)) {
        return;
    }

    // 3. Si no coincide con nada, responder 404
    sendJson(response, 404, {
        ok: false,
        message: "Ruta no encontrada",
    });
});

server.listen(PORT, HOST, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});