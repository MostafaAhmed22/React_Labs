import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams(); 
  const [movie, setMovie] = useState(null);

  const API_KEY = "bbaccb9959811ddcc5714ae379134dbb";

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}`, {
        params: {
          api_key: API_KEY,
        },
      })
      .then((response) => {
        setMovie(response.data);
      })
      .catch((error) => {
        console.error("Error fetching movie details:", error);
      });
  }, [id]);


  if (!movie)
    return (
      <div className="text-center py-5">
        <h3>Movie Not Found</h3>
      </div>
    );

  return (
    <div className="container py-5">
      <Link
        to="/movies"
        className="btn btn-sm btn-outline-dark rounded-0 text-uppercase mb-4"
      >
        Back to Movies
      </Link>

      <div className="row align-items-center">
        <div className="col-12 col-md-4 mb-4 mb-md-0">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            className="img-fluid border border-secondary shadow"
            alt={movie.title}
          />
        </div>

        <div className="col-12 col-md-8 ps-md-5">
          <h1 className="fw-bold text-uppercase mb-2">{movie.title}</h1>
          <p className="text-warning fw-semibold mb-4">
            {movie.vote_average?.toFixed(1)} / 10
          </p>

          <h5 className="text-secondary text-uppercase tracking-wider small fw-bold mb-2">
            Overview
          </h5>
          <p className="lh-lg mb-4 text-justify text-dark">
            {movie.overview}
          </p>

          <div className="row pt-2">
            <div className="col-6 col-sm-4 mb-3">
              <span className="text-secondary d-block small text-uppercase">
                Release Date
              </span>
              <span className="fw-semibold">{movie.release_date}</span>
            </div>
            <div className="col-6 col-sm-4 mb-3">
              <span className="text-secondary d-block small text-uppercase">
                Runtime
              </span>
              <span className="fw-semibold">{movie.runtime} mins</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
