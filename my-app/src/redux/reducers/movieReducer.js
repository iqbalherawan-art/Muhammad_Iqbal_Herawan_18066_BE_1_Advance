import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    movies: [],
};

const movieSlice = createSlice({
    name: "movies",
    initialState,
    reducers: {
        setMovies: (state, action) => {
            state.movies = action.payload;
        },

        addMovie: (state, action) => {
            state.movies.push(action.payload);
        },

        updateMovie: (state, action) => {
            state.movies = state.movies.map((movie) =>
                movie.id === action.payload.id
                    ? action.payload
                    : movie
            );
        },

        deleteMovie: (state, action) => {
            state.movies = state.movies.filter(
                (movie) => movie.id !== action.payload
            );
        },
    },
});

export const {
    setMovies,
    addMovie,
    updateMovie,
    deleteMovie,
} = movieSlice.actions;

export default movieSlice.reducer;