import { createStore } from "redux";

import favoritesReducer from "./Reducers/favoritesReducer";
// import removeFromFavorites from "./Reducers/remove_from_favouritesReducer";

// import combinedReducers from "./Reducers/compinedReducers";

const store = createStore(favoritesReducer);

export default store;