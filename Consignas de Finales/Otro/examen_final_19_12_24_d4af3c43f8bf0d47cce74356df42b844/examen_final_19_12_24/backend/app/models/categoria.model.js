const {DataTypes} = require('sequelize');

const CategoriaModel = (sequelize) => {

    return sequelize.define(
      "categoria", {
        id: { 
            type: DataTypes.INTEGER, 
            autoIncrement: true, 
            primaryKey: true },
        }, 
        {
            timestamps: false, 
            tableName: 'categorias'
        }
    );
  
};

module.exports = CategoriaModel;