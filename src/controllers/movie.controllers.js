import Movie from '../models/model.js';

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

export const createMovie = async (req, res) => {
    try {
        const { title, genre, duration, year, synopsis } = req.body;

        if (!title || !genre || !duration || !year) {
            return res.status(400).json({ mensaje: 'Todos los campos excepto la sinopsis son obligatorios.' });
        }

        if (!Number.isInteger(duration) || duration <= 0) {
            return res.status(400).json({ mensaje: 'La duración debe ser un número entero mayor a 0.' });
        }

        const currentYear = new Date().getFullYear();
        if (!Number.isInteger(year) || year < 1888 || year > currentYear) {
            return res.status(400).json({ mensaje: `El año debe ser un entero entre 1888 y ${currentYear}.` });
        }

        if (synopsis && typeof synopsis !== 'string') {
            return res.status(400).json({ mensaje: 'La sinopsis debe ser una cadena de texto.' });
        }

        const existingMovie = await Movie.findOne({ where: { title } });
        if (existingMovie) {
            return res.status(400).json({ mensaje: 'El título ya está registrado.' });
        }

        const newMovie = await Movie.create({ title, genre, duration, year, synopsis });
        res.status(201).json(newMovie);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la película', error: error.message });
    }
};

export const updateMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, genre, duration, year, synopsis } = req.body;

        const movie = await Movie.findByPk(id);
        if (!movie) {
            return res.status(404).json({ mensaje: 'Película no encontrada' });
        }

        if (duration && (!Number.isInteger(duration) || duration <= 0)) {
            return res.status(400).json({ mensaje: 'La duración debe ser un número entero mayor a 0.' });
        }

        if (year) {
            const currentYear = new Date().getFullYear();
            if (!Number.isInteger(year) || year < 1888 || year > currentYear) {
                return res.status(400).json({ mensaje: `El año debe ser un entero entre 1888 y ${currentYear}.` });
            }
        }

        if (synopsis && typeof synopsis !== 'string') {
            return res.status(400).json({ mensaje: 'La sinopsis debe ser una cadena de texto.' });
        }

        if (title && title !== movie.title) {
            const existingMovie = await Movie.findOne({ where: { title } });
            if (existingMovie) {
                return res.status(400).json({ mensaje: 'El título ya está registrado en otra película.' });
            }
        }

        await movie.update({ title, genre, duration, year, synopsis });
        res.status(200).json(movie);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la película', error: error.message });
    }
};

export const deleteMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await Movie.findByPk(id);
        if (!movie) {
            return res.status(404).json({ mensaje: 'Película no encontrada' });
        }
        await movie.destroy();
        res.status(200).json({ mensaje: 'Película eliminada correctamente.' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la película', error: error.message });
    }
};