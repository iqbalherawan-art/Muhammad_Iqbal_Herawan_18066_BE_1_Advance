import axios from "axios";

const BASE_URL =
    "https://69dd074b84f912a26404a896.mockapi.io/api/movies";

// GET
export const getMovies = async () => {
    const response = await axios.get(BASE_URL);

    return response.data;
};

// CREATE
export const createMovie = async (movie) => {
    const response = await axios.post(
        BASE_URL,
        movie
    );

    return response.data;
};

// UPDATE
export const editMovie = async (
    id,
    updatedMovie
) => {
    const response = await axios.put(
        `${BASE_URL}/${id}`,
        updatedMovie
    );

    return response.data;
};

// DELETE
export const deleteMovie = async (id) => {
    const response = await axios.delete(
        `${BASE_URL}/${id}`
    );

    return response.data;
};