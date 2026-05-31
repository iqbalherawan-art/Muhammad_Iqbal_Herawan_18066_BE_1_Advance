import {
  getMovies,
  getMovieByIdService,
  createMovieService,
  updateMovieService,
  deleteMovieService,
} from "../services/movieService.js";

// GET ALL + FILTER + SEARCH + SORT
export const getAllMovies = async (req, res) => {
  try {
    const movies = await getMovies(req.query);

    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET BY ID
export const getMovieById = async (req, res) => {
  try {
    const movie = await getMovieByIdService(
      req.params.id
    );

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE
export const createMovie = async (req, res) => {
  try {
    await createMovieService(req.body);

    res.status(201).json({
      message: "Movie berhasil ditambahkan",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE
export const updateMovie = async (req, res) => {
  try {
    await updateMovieService(
      req.params.id,
      req.body
    );

    res.status(200).json({
      message: "Movie berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
export const deleteMovie = async (req, res) => {
  try {
    await deleteMovieService(req.params.id);

    res.status(200).json({
      message: "Movie berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};