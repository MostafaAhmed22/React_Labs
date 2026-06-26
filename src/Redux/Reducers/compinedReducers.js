
import { combineReducers } from "redux";
import favoritesReducer from "./favoritesReducer";
import removeFromFavorites from "./remove_from_favouritesReducer";

export default combineReducers({
    favorites: favoritesReducer,
    remove_from_favorites: removeFromFavorites,
});
