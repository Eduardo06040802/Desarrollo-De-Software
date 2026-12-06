const {DataTypes} = require('sequelize');

const AutoModel = (sequelize) => {

    return sequelize.define(
      "auto", {
        id: { 
            type: DataTypes.INTEGER, 
            autoIncrement: true, 
            primaryKey: true },
        }, 
        {
            timestamps: false, 
            tableName: 'autos'
        }
    );
  
};

module.exports = AutoModel;