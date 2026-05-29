import { create } from "zustand";

import {
    getMovies,
    addMovie,
    updateMovie,
    deleteMovie,
} from "../services/api";

const useMovieStore = create((set) => ({
    movies: [],
    loading: false,

    // READ
    fetchMovies: async () => {
        set({ loading: true });
        try {
            const movies = await getMovies();
            set({ movies });
        } catch (error) {
            console.error(
                "Error fetching movies:",
                error
            );
        } finally {
            set({ loading: false });
        }
    },

    // CREATE
    createMovie: async (movie) => {
        try {
            const newMovie = await addMovie(movie);

            set((state) => ({
                movies: [
                    ...state.movies,
                    newMovie,
                ],
            }));
        } catch (error) {
            console.error(
                "Error adding movie:",
                error
            );
        }
    },

    // UPDATE
    editMovie: async (id, updatedMovie) => {
        try {
            const result = await updateMovie(
                id,
                updatedMovie
            );

            set((state) => ({
                movies: state.movies.map((movie) =>
                    movie.id === id
                        ? result
                        : movie
                ),
            }));
        } catch (error) {
            console.error(
                "Error updating movie:",
                error
            );
        }
    },

    // DELETE
    removeMovie: async (id) => {
        try {
            await deleteMovie(id);

            set((state) => ({
                movies: state.movies.filter(
                    (movie) => movie.id !== id
                ),
            }));
        } catch (error) {
            console.error(
                "Error deleting movie:",
                error
            );
        }
    },
}));

export default useMovieStore;