import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('movies', 'root', 'tu_contraseña', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false 
});
export default sequelize;