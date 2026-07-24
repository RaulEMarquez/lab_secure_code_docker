
const jwt = require('jsonwebtoken');

const JWT_SECRET = "micontraseña";

function generarToken(usuario) {
    return jwt.sign(
        { id: usuario.id },
        JWT_SECRET,
        { expiresIn: "1h" }
    );
}