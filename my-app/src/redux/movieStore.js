import { configureStore } from "@reduxjs/toolkit";

import movieReducer from "./reducers/movieReducer";

const movieStore = configureStore({
    reducer: {
        movies: movieReducer,
    },
});

export default movieStore;