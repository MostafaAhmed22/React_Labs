

export const removeFromFavorites = (movieId) => ({
  type: "REMOVE_FROM_FAVORITES",
  payload: movieId,
});