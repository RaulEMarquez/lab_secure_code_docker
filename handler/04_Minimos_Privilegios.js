module.exports = function(data) {
    const users = {
        admin: {
            role: "admin",
            canViewSensitiveData: true
        },
        juan: {
            role: "user",
            canViewSensitiveData: false
        }
    };

    const currentUser = users[data.username];

    if (!currentUser) {
        return {
            ok: false,
            message: "Usuario no encontrado"
        };
    }

    const publicData = {
        name: "Cliente Demo",
        email: "cliente@demo.com"
    };

    const sensitiveData = {
        cardNumber: "**** **** **** 1234",
        salary: "$25,000 MXN",
        internalNotes: "Cliente con crédito aprobado"
    };

    return {
        ok: true,
        message: "Acceso procesado",
        role: currentUser.role,
        data: currentUser.canViewSensitiveData
            ? { ...publicData, ...sensitiveData }
            : publicData
    };
};