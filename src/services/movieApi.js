import axios from "axios";

// Replace with your free OMDb API key after project completion
const API_KEY = "YOUR_API_KEY";

const movieApi = axios.create({
  baseURL: "https://www.omdbapi.com/",
  timeout: 10000,
});

export const searchMoviesByGenre = async (genre) => {
  try {
    const response = await movieApi.get("/", {
      params: {
        s: genre,
        type: "movie",
        apikey: API_KEY,
      },
    });

    if (
      response.data.Response === "False" ||
      !response.data.Search
    ) {
      return [];
    }

    return response.data.Search.filter(
      (movie) => movie.Poster && movie.Poster !== "N/A"
    );
  } catch (error) {
    console.error("Movie search failed:", error);
    return [];
  }
};

export const fetchMovieDetails = async (imdbID) => {
  try {
    const response = await movieApi.get("/", {
      params: {
        i: imdbID,
        plot: "full",
        apikey: API_KEY,
      },
    });

    if (response.data.Response === "False") {
      return null;
    }

    return response.data;
  } catch (error) {
    console.error("Movie details fetch failed:", error);
    return null;
  }
};