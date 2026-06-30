import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromFavorites } from "../Redux/Actions/removeFromFavorites"; 

function FavoritesMovies() {
  const dispatch = useDispatch();
  const favoriteMovies = useSelector((state) => state.favorites.items);


  // add image of movie and title
  return (
    <div className="container py-5">
      <div className="row">
        {favoriteMovies.map((movie) => (
          <div key={movie.id} className="col-md-3 mb-4">
            <div className="card bg-light text-dark p-2">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                className="card-img-top rounded-0"
                alt={movie.title}
              />
              <h6>{movie.title}</h6>
              <button
                className="btn btn-danger btn-sm mt-2"
                onClick={() => dispatch(removeFromFavorites(movie.id))}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FavoritesMovies;
