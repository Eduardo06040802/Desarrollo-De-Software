import express from "express";
import service from "./src/services/reservas.service.js";

import cors from 'cors'

const app = express();
app.use(express.json());
app.use(cors())

//completar...

app.listen(3001, () => {
    console.log("Servidor iniciado en el puerto 3001");
});
