import db from "../config/db.js";

// GET ALL MOVIES + FILTER + SEARCH + SORT
export const getMovies = async (
  queryParams = {}
) => {
  let query = "SELECT * FROM movies";
  let values = [];

  const conditions = [];

  // FILTER GENRE
  if (queryParams.genre) {
    conditions.push("genre = ?");
    values.push(queryParams.genre);
  }

  // FILTER YEAR
  if (queryParams.year) {
    conditions.push("year = ?");
    values.push(queryParams.year);
  }

  // SEARCH TITLE
  if (queryParams.search) {
    conditions.push("title LIKE ?");
    values.push(`%${queryParams.search}%`);
  }

  // WHERE
  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }

  // SORTING
  const allowedSortFields = [
    "id",
    "title",
    "genre",
    "year",
  ];

  if (
    queryParams.sortBy &&
    allowedSortFields.includes(queryParams.sortBy)
  ) {
    const order =
      queryParams.order?.toUpperCase() === "DESC"
        ? "DESC"
        : "ASC";

    query += ` ORDER BY ${queryParams.sortBy} ${order}`;
  }
console.log("QUERY:", query);
console.log("VALUES:", values);

  const [rows] = await db.execute(
    query,
    values
  );

  return rows;
};

// GET MOVIE BY ID
export const getMovieByIdService = async (
  id
) => {
  const [rows] = await db.execute(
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

  const [result] = await db.execute(
    `
      INSERT INTO movies
      (title, genre, year)
      VALUES (?, ?, ?)
    `,
    [title, genre, year]
  );

  return result;
};

// UPDATE MOVIE
export const updateMovieService = async (
  id,
  movie
) => {
  const { title, genre, year } = movie;

  const [result] = await db.execute(
    `
      UPDATE movies
      SET title = ?,
          genre = ?,
          year = ?
      WHERE id = ?
    `,
    [title, genre, year, id]
  );

  return result;
};

// DELETE MOVIE
export const deleteMovieService = async (
  id
) => {
  const [result] = await db.execute(
    "DELETE FROM movies WHERE id = ?",
    [id]
  );

  return result;
};