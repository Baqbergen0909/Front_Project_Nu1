import { initialMoviesData } from "../data/moviesData";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const cinemaApi = {
  async getMovies() {
    await delay(400);
    return initialMoviesData.map((movie) => ({
      ...movie,
      price: movie.price || 3500,
    }));
  },

  async getMovieById(id) {
    await delay(300);
    const movie = initialMoviesData.find((m) => Number(m.id) === Number(id));
    if (!movie) {
      throw new Error("Фильм не найден");
    }
    return {
      ...movie,
      price: movie.price || 3500,
    };
  },
};