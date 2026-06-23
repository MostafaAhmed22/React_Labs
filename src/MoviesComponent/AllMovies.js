//bbaccb9959811ddcc5714ae379134dbb

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios"; // Importing standard axios directly
import TitleComponent from "../Component/TitleComponent";

function AllMovies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  const API_KEY = "bbaccb9959811ddcc5714ae379134dbb";

  useEffect(() => {
    //calling api
    axios
      .get("https://api.themoviedb.org/3/movie/popular", {
        params: {
          api_key: API_KEY,
          page: page,
        },
      })
      .then((response) => {
        setMovies(response.data.results);
      })
      .catch((error) => {
        console.error("Error fetching data directly with axios:", error);
      });
  }, [page]); 

  return (
    <div className="container py-5">
      <TitleComponent title="All Movies"/>

      <div className="row">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
          >
            <div className="card bg-white border-secondary h-100 rounded-0 text-dark">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                className="card-img-top rounded-0"
                alt={movie.title}
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <h6 className="card-title fw-bold text-truncate">
                  {movie.title}
                </h6>
                <Link
                  to={`/movie/${movie.id}`}
                  className="btn btn-outline-dark btn-sm rounded-0 w-100 text-uppercase mt-2"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

{/* // pagination */}
      <div className="d-flex justify-content-center align-items-center mt-5">
        <button
          className="btn btn-outline-dark rounded-0 px-4 me-3"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>
        <span className="fw-bold fs-5 mx-2">Page {page}</span>
        <button
          className="btn btn-outline-dark rounded-0 px-4 ms-3"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AllMovies;