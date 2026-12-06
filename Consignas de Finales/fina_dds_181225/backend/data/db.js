import { Sequelize } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Esto guardará la DB en la misma carpeta donde esté este archivo (data/)
const databaseFile = path.resolve(__dirname, 'database.sqlite');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: databaseFile,
    logging: false,
});

export default sequelize;