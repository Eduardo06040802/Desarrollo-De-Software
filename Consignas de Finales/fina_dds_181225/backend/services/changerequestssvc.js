import changerequestsRepo from "../repositories/changerequestsRepository.js";

const listar = async (filters) => {
    // Normalizar filtros
    const parsed = {};

    // Convertir 'true'/'false'/'1'/'0' a Booleano real
    if (filters.implementado !== undefined) {
        const v = filters.implementado;
        // Esta lógica cubre strings "true", "1" y booleanos reales
        parsed.implementado = (v === '1' || v === 'true' || v === true || v === 1);
    }

    // Pasar el filtro de aplicación si existe
    if (filters.aplicacion) {
        parsed.aplicacion = filters.aplicacion;
    }

    return await changerequestsRepo.findAll(parsed);
};

const obtenerPorId = async (id) => {
    return await changerequestsRepo.findById(id);
};

const actualizarEstado = async (id, implementado) => {
    // Aseguramos que sea booleano antes de enviarlo al repo
    const value = (implementado === '1' || implementado === 'true' || implementado === true || implementado === 1);
    return await changerequestsRepo.updateImplementado(id, value);
};

export default { listar, obtenerPorId, actualizarEstado };