const JWT_SECRET = process.env.JWT_SECRET;


const users = {
    admin: {
        password: "123456",
        role: "admin"
    },
    juan: {
        password: "123456",
        role: "user"
    }
};

// ===============================
// Simulación de generación de JWT
// ===============================
function generateFakeJWT(payload) {

    const header = Buffer.from(
        JSON.stringify({
            alg: "HS256",
            typ: "JWT"
        })
    ).toString("base64url");

    const body = Buffer.from(
        JSON.stringify(payload)
    ).toString("base64url");

    // Simulación de la firma
    const signature = Buffer.from(
        `${header}.${body}.${JWT_SECRET}`
    ).toString("base64url");

    return `${header}.${body}.${signature}`;
}

// ===============================
// Simulación de lectura del JWT
// ===============================
function verifyFakeJWT(token) {

    const [header, body, signature] = token.split(".");

    const expectedSignature = Buffer.from(
        `${header}.${body}.${JWT_SECRET}`
    ).toString("base64url");

    if (signature !== expectedSignature) {
        throw new Error("Token inválido");
    }

    return JSON.parse(
        Buffer.from(body, "base64url").toString()
    );
}

// ===============================
// Endpoint
// ===============================
module.exports = function (data) {

    const { username, password, token } = data;

    // ===============================
    // 1. Usuario ya autenticado
    // ===============================

    if (token) {

        const payload = verifyFakeJWT(token);

        // Autorización

        if (payload.role !== "admin") {

            return {
                ok: false,
                message: "Acceso denegado. No tienes permisos."
            };

        }

        return {
            ok: true,
            message: "Acceso permitido",
            data: {
                report: "Reporte financiero interno",
                total: "$150,000 MXN"
            }
        };

    }

    // ===============================
    // 2. Buscar usuario
    // ===============================

    const user = users[username];

    if (!user) {

        return {
            ok: false,
            message: "Usuario no encontrado"
        };

    }

    // ===============================
    // 3. Validar contraseña
    // ===============================

    if (user.password !== password) {

        return {
            ok: false,
            message: "Contraseña incorrecta"
        };

    }

    // ===============================
    // 4. Generar JWT
    // ===============================

    const tokenGenerated = generateFakeJWT({
        username,
        role: user.role
    });

    return {

        ok: true,

        message: "Inicio de sesión correcto",

        token: tokenGenerated,

        role: user.role

    };

};