import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import movieRoutes from "./routes/movieRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/movies", movieRoutes);

app.get("/api", (req, res) => {
    res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(5000, () => {
    console.log("Server running on port 5000");

app.listen(PORT, () => {
    console.log(
        `Server running on port ${PORT}`
    );
});});
