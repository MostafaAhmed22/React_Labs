const initialState = {
  items: [], // Array of favorite movie 
};

function favoritesReducer(state = initialState, action) {
  switch (action.type) {
    case "TOGGLE_FAVORITE": {
      const movie = action.payload;
      const exists = state.items.find((item) => item.id === movie.id);

      if (exists) {
        // Remove it if it's already there
        return {
          ...state,
          items: state.items.filter((item) => item.id !== movie.id),
        };
      } else {
        // Add it if it doesn't exist
        return {
          ...state,
          items: [...state.items, movie],
        };
      }
    }
    case "REMOVE_FROM_FAVORITES": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }
    default:
      return state;
  }
}

export default favoritesReducer;
