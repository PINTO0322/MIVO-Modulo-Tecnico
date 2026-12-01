const { pool } = require('../config/mysqlDb');

const obtenerUsuarioTecnico = async (idUsuario) => {
    const [rows] = await pool.execute(`
        SELECT id_usuario, hash, id_tecnico
        FROM vista_acceso_tecnico
        WHERE id_usuario = ?
        LIMIT 1
    `, [idUsuario]);

    return rows[0] || null;
};

const obtenerUsuarioTecnicoPorCorreo = async (correoElectronico) => {
    const [rows] = await pool.execute(`
        SELECT acceso.id_usuario, acceso.hash, acceso.id_tecnico
        FROM vista_acceso_tecnico AS acceso
        INNER JOIN tecnico AS t ON t.id_tecnico = acceso.id_tecnico
        WHERE t.correo_electronico = ?
        LIMIT 1
    `, [correoElectronico]);

    return rows[0] || null;
};

module.exports = {
    obtenerUsuarioTecnico,
    obtenerUsuarioTecnicoPorCorreo
};