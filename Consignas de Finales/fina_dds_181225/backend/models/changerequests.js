import { Model, DataTypes } from "sequelize";
import sequelize from "../data/db.js";

class ChangeRequest extends Model {}

ChangeRequest.init({
    idChangeRequest: { 
        type: DataTypes.INTEGER, 
        autoIncrement: true, 
        primaryKey: true 
    },
    changeNumber: { 
        type: DataTypes.STRING(10), // Requerimiento: 10 caracteres 
        allowNull: false, 
        validate: { 
            notEmpty: true,
            len: [1, 10] // Validación de seguridad
        }
    },
    fechaImplementacion: { 
        type: DataTypes.DATE, 
        allowNull: false 
    },
    aplicacion: { 
        type: DataTypes.STRING(30), // Requerimiento: 30 caracteres 
        allowNull: false, 
        validate: { 
            notEmpty: true,
            len: [1, 30] 
        }
    },
    implementado: { 
        type: DataTypes.BOOLEAN, 
        allowNull: false 
    },
}, {
    sequelize,
    modelName: "ChangeRequest",
    tableName: "ChangeRequests",
    timestamps: false, // El enunciado no pide createdAt/updatedAt
});

export default ChangeRequest;