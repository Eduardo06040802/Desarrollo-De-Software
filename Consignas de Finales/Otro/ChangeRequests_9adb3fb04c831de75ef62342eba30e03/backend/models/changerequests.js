import { Model, DataTypes } from "sequelize";
import sequelize from "../data/db.js";

class ChangeRequest extends Model{}

ChangeRequest.init({
    idChangeRequest: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    changeNumber: { type: DataTypes.STRING, allowNull: false , validate: { len: [1, 30] }},
    fechaImplementacion: { type: DataTypes.DATE, allowNull: false },
    aplicacion: { type: DataTypes.STRING, allowNull: false , validate: { len: [1, 30] }},
    implementado: { type: DataTypes.BOOLEAN, allowNull: false },
    },
    {
        sequelize,
        modelName: "ChangeRequest",
        tableName: "ChangeRequests",
        timestamps: false,
    }
 );

export default ChangeRequest;