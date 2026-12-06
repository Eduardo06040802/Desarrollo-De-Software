import Sequelize from "sequelize";
import TurnoModel from "./turno.js";
import EspecialidadModel from "./especialidad.js";

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './reservas.db'
});

const Especialidad = sequelize.define(
    'Especialidad',
    EspecialidadModel.EspecialidadAttributes,
    EspecialidadModel.EspecialidadOptions
);

const Turno = sequelize.define(
    'Turno',
    TurnoModel.TurnoAttributes,
    TurnoModel.TurnoOptions
);

// Relaciones: cada turno pertenece a una especialidad
Turno.belongsTo(Especialidad, {
    as: 'especialidad',
    foreignKey: 'especialidadCodigo',
    targetKey: 'codigo'
});

Especialidad.hasMany(Turno, {
    as: 'turnos',
    foreignKey: 'especialidadCodigo',
    sourceKey: 'codigo'
});

try {
    await sequelize.sync();
}
catch (err){
    console.log({msg: err.message});
}

export { sequelize, Turno, Especialidad };
export default sequelize;
