import React, { useEffect, useState } from "react";
import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    setMovies,
    addMovie,
    updateMovie,
    deleteMovie,
} from "../redux/reducers/movieReducer";

import {
    getMovies,
    createMovie,
    editMovie,
    deleteMovie as deleteMovieAPI,
} from "../services/api";

export default function Crud() {
    const dispatch = useDispatch();

    // ambil data dari redux
    const movies = useSelector(
        (state) => state.movies.movies
    );

    const [loading, setLoading] = useState(false);

    const [newMovie, setNewMovie] = useState({
        title: "",
        genre: "",
        year: "",
        image: "",
        description: "",
    });

    const [editingMovie, setEditingMovie] =
        useState(null);

    const [imagePreview, setImagePreview] =
        useState("");

    const [imageUploadMode, setImageUploadMode] =
        useState("url");

    // GET DATA
    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        try {
            setLoading(true);

            const data = await getMovies();

            dispatch(setMovies(data));
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    // IMAGE URL
    const handleImageChange = (e) => {
        const url = e.target.value;

        setNewMovie({
            ...newMovie,
            image: url,
        });

        setImagePreview(url);
    };

    // FILE UPLOAD
    const handleFileUpload = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();

            reader.onload = (event) => {
                const base64Image =
                    event.target.result;

                setNewMovie({
                    ...newMovie,
                    image: base64Image,
                });

                setImagePreview(base64Image);
            };

            reader.readAsDataURL(file);
        }
    };

    // CREATE
    const handleCreateMovie = async () => {
    try {
        const movie = {
            ...newMovie,
            year: parseInt(newMovie.year),
        };

        console.log("DATA DIKIRIM:", movie);

        const response = await createMovie(movie);

        console.log("RESPONSE API:", response);

        dispatch(addMovie(response));

        setNewMovie({
            title: "",
            genre: "",
            year: "",
            image: "",
            description: "",
        });

    } catch (error) {
        console.log("ERROR ADD MOVIE:", error);
    }
};

    // UPDATE
    const handleUpdateMovie = async () => {
        try {
            const response = await editMovie(
                editingMovie.id,
                editingMovie
            );

            dispatch(updateMovie(response));

            setEditingMovie(null);
        } catch (error) {
            console.log(error);
        }
    };

    // DELETE
    const handleDeleteMovie = async (id) => {
        try {
            await deleteMovieAPI(id);

            dispatch(deleteMovie(id));
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div
            style={{
                padding: "20px",
                backgroundColor: "#141414",
                color: "white",
                minHeight: "100vh",
                fontFamily:
                    "Arial, sans-serif",
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                }}
            >
                <h1
                    style={{
                        color: "#e50914",
                        marginBottom: "30px",
                        textAlign: "center",
                    }}
                >
                    🎬 Movie Admin Panel
                </h1>

                {loading && <p>Loading...</p>}

                {/* CREATE FORM */}
                <div
                    style={{
                        marginBottom: "40px",
                        padding: "30px",
                        backgroundColor: "#2c2c2c",
                        borderRadius: "12px",
                    }}
                >
                    <h2>Add New Movie</h2>

                    <input
                        type="text"
                        placeholder="Title"
                        value={newMovie.title}
                        onChange={(e) =>
                            setNewMovie({
                                ...newMovie,
                                title:
                                    e.target.value,
                            })
                        }
                        style={inputStyle}
                    />

                    <input
                        type="text"
                        placeholder="Genre"
                        value={newMovie.genre}
                        onChange={(e) =>
                            setNewMovie({
                                ...newMovie,
                                genre:
                                    e.target.value,
                            })
                        }
                        style={inputStyle}
                    />

                    <input
                        type="number"
                        placeholder="Year"
                        value={newMovie.year}
                        onChange={(e) =>
                            setNewMovie({
                                ...newMovie,
                                year:
                                    e.target.value,
                            })
                        }
                        style={inputStyle}
                    />

                    <select
                        value={imageUploadMode}
                        onChange={(e) =>
                            setImageUploadMode(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >
                        <option value="url">
                            Image URL
                        </option>

                        <option value="file">
                            Upload File
                        </option>
                    </select>

                    {imageUploadMode === "url" ? (
                        <input
                            type="text"
                            placeholder="Image URL"
                            value={newMovie.image}
                            onChange={
                                handleImageChange
                            }
                            style={inputStyle}
                        />
                    ) : (
                        <input
                            type="file"
                            accept="image/*"
                            onChange={
                                handleFileUpload
                            }
                            style={inputStyle}
                        />
                    )}

                    <textarea
                        placeholder="Description"
                        value={
                            newMovie.description
                        }
                        onChange={(e) =>
                            setNewMovie({
                                ...newMovie,
                                description:
                                    e.target.value,
                            })
                        }
                        style={{
                            ...inputStyle,
                            minHeight: "80px",
                        }}
                    />

                    {imagePreview && (
                        <img
                            src={imagePreview}
                            alt="preview"
                            style={{
                                width: "200px",
                                borderRadius: "8px",
                                marginBottom:
                                    "20px",
                            }}
                        />
                    )}

                    <button
                        onClick={
                            handleCreateMovie
                        }
                        style={buttonStyle}
                    >
                        Add Movie
                    </button>
                </div>

                {/* MOVIE LIST */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fill,minmax(300px,1fr))",
                        gap: "20px",
                    }}
                >
                    {movies.map((movie) => (
                        <div
                            key={movie.id}
                            style={cardStyle}
                        >
                            {editingMovie &&
                            editingMovie.id ===
                                movie.id ? (
                                <>
                                    <input
                                        type="text"
                                        value={
                                            editingMovie.title
                                        }
                                        onChange={(
                                            e
                                        ) =>
                                            setEditingMovie(
                                                {
                                                    ...editingMovie,
                                                    title:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        }
                                        style={
                                            inputStyle
                                        }
                                    />

                                    <input
                                        type="text"
                                        value={
                                            editingMovie.genre
                                        }
                                        onChange={(
                                            e
                                        ) =>
                                            setEditingMovie(
                                                {
                                                    ...editingMovie,
                                                    genre:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        }
                                        style={
                                            inputStyle
                                        }
                                    />

                                    <button
                                        onClick={
                                            handleUpdateMovie
                                        }
                                        style={
                                            buttonStyle
                                        }
                                    >
                                        Save
                                    </button>
                                </>
                            ) : (
                                <>
                                    <img
                                        src={
                                            movie.image
                                        }
                                        alt={
                                            movie.title
                                        }
                                        style={{
                                            width:
                                                "100%",
                                            height:
                                                "250px",
                                            objectFit:
                                                "cover",
                                            borderRadius:
                                                "8px",
                                        }}
                                    />

                                    <h3>
                                        {
                                            movie.title
                                        }
                                    </h3>

                                    <p>
                                        {
                                            movie.genre
                                        }
                                    </p>

                                    <p>
                                        {
                                            movie.year
                                        }
                                    </p>

                                    <p>
                                        {
                                            movie.description
                                        }
                                    </p>

                                    <div
                                        style={{
                                            display:
                                                "flex",
                                            gap: "10px",
                                        }}
                                    >
                                        <button
                                            onClick={() =>
                                                setEditingMovie(
                                                    movie
                                                )
                                            }
                                            style={
                                                buttonStyle
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDeleteMovie(
                                                    movie.id
                                                )
                                            }
                                            style={
                                                deleteButtonStyle
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// STYLES
const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #555",
    backgroundColor: "#333",
    color: "white",
    boxSizing: "border-box",
};

const buttonStyle = {
    backgroundColor: "#e50914",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
};

const deleteButtonStyle = {
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
};

const cardStyle = {
    backgroundColor: "#2c2c2c",
    padding: "20px",
    borderRadius: "12px",
};