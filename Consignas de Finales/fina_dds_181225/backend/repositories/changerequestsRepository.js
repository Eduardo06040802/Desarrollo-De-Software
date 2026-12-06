    import { Op } from "sequelize"; // Necesario para filtros como LIKE
    import ChangeRequest from "../models/changerequests.js";

    const findAll = async ({ implementado, aplicacion } = {}) => {
        const where = {};

        // Filtro por estado (booleano)
        if (implementado !== undefined && implementado !== null) {
            where.implementado = implementado;
        }

        // Filtro por nombre de aplicación (usamos LIKE para búsqueda flexible)
        if (aplicacion) {
            where.aplicacion = { [Op.like]: `%${aplicacion}%` };
        }

        return await ChangeRequest.findAll({ 
            where, 
            order: [['fechaImplementacion', 'ASC']] // Ordenar por fecha es buena práctica
        });
    };

    const findById = async (id) => {
        return await ChangeRequest.findByPk(id);
    };

    const updateImplementado = async (id, implementado) => {
        const cr = await ChangeRequest.findByPk(id);
        if (!cr) return null;
        
        cr.implementado = implementado;
        await cr.save();
        return cr;
    };

    export default { findAll, findById, updateImplementado };