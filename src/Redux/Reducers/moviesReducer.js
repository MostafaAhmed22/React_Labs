const INITIAL_VALUE = {
  list: [],
};

export default function MoviesReducer(state = INITIAL_VALUE, action) {
  switch (action.type) {
    case "GET_MOVIES":
      return {
        list: action.payload,
      };
    default:
      return state;
  }
}
