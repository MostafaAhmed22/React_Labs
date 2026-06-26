const initialState = {
  items: [], // Array of favorite movie
};

function removeFromFavorites(state = initialState, action) {
  switch (action.type) {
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

export default removeFromFavorites;
