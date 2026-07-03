import express from 'express';
import sequelize from './src/config/database.js';
import movieRoutes from './src/routes/movie.rutes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/movies', movieRoutes);

app.get('/', (req, res) => {
    res.json({ mensaje: '¡Servidor base funcionando de diez!' });
});

sequelize.sync({ force: false }) 
    .then(() => {
        console.log('Conexión a la base de datos e historial de tablas OK.');
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(error => {
        console.error('Error al conectar la base de datos:', error);
    });