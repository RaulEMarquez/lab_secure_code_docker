module.exports = function(data) {
    const safeMode = false; // cambia a true para corregir el XSS

    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '/': '&#x2F;'
    };

    const sanitizedComment = data.comment.replace(/[&<>"'/]/g, match => map[match]);

    return {
        ok: true,
        message: safeMode
            ? "Modo seguro: comentario sanitizado"
            : "Modo vulnerable: comentario sin sanitizar",
        data: {
            ...data,
            comment: safeMode ? sanitizedComment : data.comment
        }
    };
};