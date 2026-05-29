import db from "../config/db.js";

// GET ALL MOVIES
export const getMovies = async () => {
    const [rows] = await db.promise().query(
        "SELECT * FROM movies"
    );

    return rows;
};

// GET MOVIE BY ID
export const getMovieByIdService = async (id) => {
    const [rows] = await db.promise().query(
        "SELECT * FROM movies WHERE id = ?",
        [id]
    );

    return rows[0];
};

// CREATE MOVIE
export const createMovieService = async (
    movie
) => {
    const { title, genre, year } = movie;

    await db.promise().query(
        "INSERT INTO movies (title, genre, year) VALUES (?, ?, ?)",
        [title, genre, year]
    );
};

// UPDATE MOVIE
export const updateMovieService = async (
    id,
    movie
) => {
    const { title, genre, year } = movie;

    await db.promise().query(
        "UPDATE movies SET title=?, genre=?, year=? WHERE id=?",
        [title, genre, year, id]
    );
};

// DELETE MOVIE
export const deleteMovieService = async (
    id
) => {
    await db.promise().query(
        "DELETE FROM movies WHERE id=?",
        [id]
    );
};