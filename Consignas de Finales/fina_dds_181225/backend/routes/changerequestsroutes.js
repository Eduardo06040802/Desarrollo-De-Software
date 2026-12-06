import Express from "express";
import changerequestsSvc from "../services/changerequestssvc.js"; 

const router = Express.Router();

// 1. GET /api/changerequests
// Requerimiento: Listar todas o con filtros (implementado, aplicacion) [cite: 30, 45]
router.get('/changerequests', async (req, res) => {
    try {
        const { implementado, aplicacion } = req.query;
        const filtros = {};

        // Validación y conversión de String a Boolean
        if (implementado !== undefined) {
            filtros.implementado = implementado === 'true';
        }
        
        if (aplicacion) {
            filtros.aplicacion = aplicacion;
        }

        const results = await changerequestsSvc.listar(filtros);
        res.json(results);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al obtener las solicitudes de cambio' });
    }
});

// 2. GET /api/changerequests/:id
// Requerimiento: Obtener por id [cite: 46]
router.get('/changerequests/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const item = await changerequestsSvc.obtenerPorId(id);
        
        if (!item) {
            return res.status(404).json({ error: 'Solicitud no encontrada' });
        }
        
        res.json(item);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al obtener la solicitud' });
    }
});

// 3. PUT /api/changerequests/:id
// Requerimiento: Actualizar el estado de la solicitud (campo -> implementado) [cite: 47]
router.put('/changerequests/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { implementado } = req.body;

        // Validación estricta
        if (implementado === undefined || typeof implementado !== 'boolean') {
            return res.status(400).json({ error: 'El campo "implementado" es obligatorio y debe ser booleano' });
        }

        const updated = await changerequestsSvc.actualizarEstado(id, implementado);
        
        if (!updated) {
            return res.status(404).json({ error: 'Solicitud no encontrada para actualizar' });
        }
        
        res.json(updated);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al actualizar la solicitud' });
    }
});

export default router;