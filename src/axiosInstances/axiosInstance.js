import axios from "axios";
import store from "../Redux/store";
import { loaderAction } from "../Redux/Actions/loader";

export const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

// const instance = axios.create();

// Add a request interceptor
axiosInstance.interceptors.request.use(
  function (config) {
    config.params = {
      ...config.params,
      api_key: "bbaccb9959811ddcc5714ae379134dbb",
    };
    store.dispatch(loaderAction(true));
   

    return config;
  },
  function (error) {
    // Do something with the request error
    return Promise.reject(error);
  },
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  function (response) {
    store.dispatch(loaderAction(false));
    // Any status code that lies within the range of 2xx causes this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    // Any status codes that fall outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
  },
);
