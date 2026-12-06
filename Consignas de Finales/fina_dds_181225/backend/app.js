import Express from "express";
import Cors from "cors";
import db from "./data/db.js";
import ChangeRequestsModel from "./models/changerequests.js";
import changerequestsRoutes from "./routes/changerequestsroutes.js";

import dotenv from 'dotenv';

dotenv.config();

const app = Express();
const PORT = process.env.PORT || 3001;

// Logger simple
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Middlewares
app.use(Express.json());
app.use(Cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }));

// Rutas API
app.use('/api', changerequestsRoutes);

// Ruta raíz informativa
app.get('/', (req, res) => {
    res.send('API disponible en /api. Usar /api/changerequests');
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

// Inicializacion de la BD y datos de ejemplo
async function DBInit() {
    try {
        // No forzamos drop automático para evitar re-seeds en reinicios
        await db.sync();

        // Solo insertar datos de ejemplo si la tabla está vacía
        const count = await ChangeRequestsModel.count();
        if (count === 0) {
            await ChangeRequestsModel.bulkCreate([
                { changeNumber: "CHG0068029", fechaImplementacion: '2025-12-06 13:00', aplicacion: 'eCard', implementado: true },
                { changeNumber: "CHG0039269", fechaImplementacion: '2025-12-07 15:00', aplicacion: 'Lotus6', implementado: false },
                { changeNumber: "CHG0058796", fechaImplementacion: '2025-12-14 13:00', aplicacion: 'RigthsCenter', implementado: false },
                { changeNumber: "CHG0036541", fechaImplementacion: '2025-12-14 13:00', aplicacion: 'RigthsCenter', implementado: false },
                { changeNumber: "CHG0025896", fechaImplementacion: '2025-12-20 13:00', aplicacion: 'ReleaseScheduler', implementado: false },
                { changeNumber: "CHG0014785", fechaImplementacion: '2025-12-20 13:00', aplicacion: 'eCard', implementado: false },
                { changeNumber: "CHG0098563", fechaImplementacion: '2025-12-21 13:00', aplicacion: 'Lotus6', implementado: false },
                { changeNumber: "CHG0025471", fechaImplementacion: '2026-01-11 13:00', aplicacion: 'MusicRights', implementado: false },
                { changeNumber: "CHG0036987", fechaImplementacion: '2026-01-11 13:00', aplicacion: 'MusicRights', implementado: false },
                { changeNumber: "CHG0025631", fechaImplementacion: '2026-01-11 13:00', aplicacion: 'Lotus6', implementado: false },
                { changeNumber: "CHG0025364", fechaImplementacion: '2026-01-11 13:00', aplicacion: 'eCard', implementado: false }
            ]);
            console.log("Base de datos sincronizada y datos cargados.");
        } else {
            console.log(`Base de datos sincronizada. Registros existentes: ${count}`);
        }
    } catch (error) {
        console.error("Error al inicializar la base de datos:", error);
        throw error;
    }
}

// Iniciar servidor después de inicializar BD
(async function start() {
    try {
        await DBInit();
        app.listen(PORT, () => console.log(`Servidor escuchando peticiones en http://localhost:${PORT}`));
    } catch (err) {
        console.error('No se pudo iniciar el servidor:', err);
        process.exit(1);
    }
}());