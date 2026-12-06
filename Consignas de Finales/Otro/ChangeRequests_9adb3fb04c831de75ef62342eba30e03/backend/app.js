import Express from "express";
import Cors from "cors";
import db from "./data/db.js";
import ChangeRequestsModel from "./models/changerequests.js";


const app = Express();

app.use(Express.json());
app.use(Cors());

// Configuración de rutas



// Inicializacion de la BD
async function DBInit() {
    await db.sync({ force: true });
    await ChangeRequestsModel.bulkCreate([
        { changeNumber: "CHG0068029", fechaImplementacion: '2025-12-06 13:00', 
            aplicacion: 'eCard', implementado: '1' },
        { changeNumber: "CHG0039269", fechaImplementacion: '2025-12-07 15:00', 
            aplicacion: 'Lotus6', implementado: '0' },
        { changeNumber: "CHG0058796", fechaImplementacion: '2025-12-14 13:00', 
            aplicacion: 'RigthsCenter', implementado: '0' },
        { changeNumber: "CHG0036541", fechaImplementacion: '2025-12-14 13:00', 
            aplicacion: 'RigthsCenter', implementado: '0' },
        { changeNumber: "CHG0025896", fechaImplementacion: '2025-12-20 13:00', 
            aplicacion: 'ReleaseScheduler', implementado: '0' },
        { changeNumber: "CHG0014785", fechaImplementacion: '2025-12-20 13:00', 
            aplicacion: 'eCard', implementado: '0' },
        { changeNumber: "CHG0098563", fechaImplementacion: '2025-12-21 13:00', 
            aplicacion: 'Lotus6', implementado: '0' },
        { changeNumber: "CHG0025471", fechaImplementacion: '2026-01-11 13:00', 
            aplicacion: 'MusicRights', implementado: '0' },
        { changeNumber: "CHG0036987", fechaImplementacion: '2026-01-11 13:00', 
            aplicacion: 'MusicRights', implementado: '0' },
        { changeNumber: "CHG0025631", fechaImplementacion: '2026-01-11 13:00', 
            aplicacion: 'Lotus6', implementado: '0' },
        { changeNumber: "CHG0025364", fechaImplementacion: '2026-01-11 13:00', 
            aplicacion: 'eCard', implementado: '0' }

    ]);
}

DBInit().then(() => {
    app.listen(3001, async() => console.log('Servidor escuchando peticiones en http://localhost:3001'));
});