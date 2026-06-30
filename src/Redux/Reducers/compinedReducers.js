
import { combineReducers } from "redux";
import favoritesReducer from "./favoritesReducer";
import removeFromFavorites from "./remove_from_favouritesReducer";
import moviesReducer from "./moviesReducer";
import loaderReducer from "./loaderReducer";

export default combineReducers({
    favorites: favoritesReducer,
    remove_from_favorites: removeFromFavorites,
    movies: moviesReducer,
    loader : loaderReducer
});
