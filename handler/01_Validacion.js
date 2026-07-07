module.exports = function(data){

    if(!data.user) {
        return {
            ok: false,
            message: "Ingresa el nombre de usuario",
            code: 400
        }
    }
    if(!data.pass) {
        return {
            ok: false,
            message: "Ingresa la contraseña",
            code: 400
        }
    }

    return{
        ok:true,
        message:"Validación correcta",
        data
    }

}