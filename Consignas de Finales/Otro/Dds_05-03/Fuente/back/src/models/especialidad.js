import { DataTypes } from "sequelize";

const EspecialidadAttributes = {
    codigo: {
        type: DataTypes.STRING(10),
        primaryKey: true,
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "El código de la especialidad es obligatorio"
            }
        }
    },
    descripcion: {
        type: DataTypes.STRING(60),
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "La descripción de la especialidad es obligatoria"
            }
        }
    }
};

const EspecialidadOptions = {
    tableName: 'Especialidades',
    timestamps: false
};

export default {
    EspecialidadAttributes,
    EspecialidadOptions
};
