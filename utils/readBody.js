function readBody(request) {
    return new Promise((resolve, reject) => {
        let body = "";

        request.on("data", (chunk) => {
            body += chunk.toString();

            // Límite sencillo de 1 MB
            if (body.length > 1_000_000) {
                reject(new Error("La petición es demasiado grande"));
                request.destroy();
            }
        });

        request.on("end", () => {
            try {
                const data = body ? JSON.parse(body) : {};
                resolve(data);
            } catch {
                reject(new Error("El cuerpo debe contener JSON válido"));
            }
        });

        request.on("error", () => {
            reject(new Error("No fue posible leer la petición"));
        });
    });
}

module.exports = {
    readBody,
};