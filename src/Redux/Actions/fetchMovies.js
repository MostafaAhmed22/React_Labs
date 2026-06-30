
import { axiosInstance } from "../../axiosInstances/axiosInstance";

export const getMoviesList = (page = 1) => (dispatch) => {
  return axiosInstance
    .get("/movie/popular", { params: { page } })
    .then((res) =>
      dispatch({
        type: "GET_MOVIES",
        payload: res.data,
      }),
    )
    .catch((err) => console.log(err));
};

