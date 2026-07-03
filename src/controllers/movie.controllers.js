import Movie from '../models/model.js'; // Acordate que tu archivo se llama model.js

export const getAllMovies = async (req, res) => {
    try {
        const movies = await Movie.findAll();
        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las películas', error: error.message });
    }
};

export const getMovieById = async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await Movie.findByPk(id);
        
        if (!movie) {
            return res.status(404).json({ mensaje: 'Película no encontrada' });
        }
        
        res.status(200).json(movie);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener la película', error: error.message });
    }
};

export const createMovie = (req, res) => { res.send('Próximamente POST'); };
export const updateMovie = (req, res) => { res.send('Próximamente PUT'); };
export const deleteMovie = (req, res) => { res.send('Próximamente DELETE'); };