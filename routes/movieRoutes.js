import express from "express";

import {
    getAllMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie,
} from "../controllers/movieController.js";

const router = express.Router();

// GET ALL
router.get("/", getAllMovies);

// GET BY ID
router.get("/:id", getMovieById);

// CREATE
router.post("/", createMovie);

// UPDATE
router.patch("/:id", updateMovie);

// DELETE
router.delete("/:id", deleteMovie);

export default router;