const handlers = {
    validation: require("../handler/01_Validacion"),
    sanitization: require("../handler/02_Sanitizacion"),
    authentication: require("../handler/03_Informacion_Sensible"),
    authorization: require("../handler/04_Minimos_Privilegios"),
    leastPrivilege: require("../handler/05_Autenticacion_Autorizacion")
};