import { useEffect, useState } from "react";

import {
    getMovies,
    addMovie,
    updateMovie,
    deleteMovie,
} from "../services/api";

export default function useMovies() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    // GET MOVIES
    const fetchMovies = async () => {
        try {
            const data = await getMovies();

            console.log("FETCH DATA:", data);

            setMovies(data || []);
        } catch (error) {
            console.error("FETCH ERROR:", error);
        } finally {
            setLoading(false);
        }
    };

    // CREATE MOVIE
    const createMovie = async (movie) => {
        try {
            const response = await addMovie(movie);

            setMovies((prev) => [...prev, response]);

            return response;
        } catch (error) {
            console.error("CREATE ERROR:", error);
        }
    };

    // UPDATE MOVIE
    const editMovie = async (id, updatedMovie) => {
        try {
            const response = await updateMovie(
                id,
                updatedMovie
            );

            setMovies((prev) =>
                prev.map((movie) =>
                    movie.id === id
                        ? response
                        : movie
                )
            );

            return response;
        } catch (error) {
            console.error("UPDATE ERROR:", error);
        }
    };

    // DELETE MOVIE
    const removeMovie = async (id) => {
        try {
            await deleteMovie(id);

            setMovies((prev) =>
                prev.filter(
                    (movie) => movie.id !== id
                )
            );
        } catch (error) {
            console.error("DELETE ERROR:", error);
        }
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    return {
        movies,
        loading,
        createMovie,
        editMovie,
        removeMovie,
        fetchMovies,
    };
}