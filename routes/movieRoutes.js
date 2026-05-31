import express from "express";

import {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movieController.js";

import {
  authenticateToken,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get(
  "/",
  authenticateToken,
  getAllMovies
);

router.get(
  "/:id",
  authenticateToken,
  getMovieById
);

router.post(
  "/",
  authenticateToken,
  createMovie
);

router.put(
  "/:id",
  authenticateToken,
  updateMovie
);

router.delete(
  "/:id",
  authenticateToken,
  deleteMovie
);

export default router;