import { DataTypes } from "sequelize";

const TurnoAttributes = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "La fecha del turno es obligatoria"
            }
        }
    },
    hora: {
        type: DataTypes.STRING(5),
        allowNull: false,
        validate: {
            is: {
                args: /^([0-1]\d|2[0-3]):[0-5]\d$/,
                msg: "La hora debe tener formato HH:mm"
            }
        }
    },
    dniPaciente: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: {
                args: 1,
                msg: "El DNI del paciente es obligatorio"
            }
        }
    },
    especialidadCodigo: {
        type: DataTypes.STRING(10),
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "Debe seleccionar una especialidad"
            }
        }
    },
    profesional: {
        type: DataTypes.STRING(80),
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "El profesional es obligatorio"
            }
        }
    },
    modalidad: {
        type: DataTypes.ENUM('presencial', 'virtual'),
        allowNull: false,
        validate: {
            isIn: {
                args: [['presencial', 'virtual']],
                msg: "La modalidad debe ser presencial o virtual"
            }
        }
    },
    obraSocial: {
        type: DataTypes.STRING(80),
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "La obra social es obligatoria"
            }
        }
    }
};

const TurnoOptions = {
    tableName: 'Turnos',
    timestamps: false
};

export default {
    TurnoAttributes,
    TurnoOptions
};
