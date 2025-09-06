
import React from "react";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../contexts/MovieContext";

function Favorites() {
    const { favorites } = useMovieContext();

    return (
        <div className="favorites-page">
            <h2>My Favorite Movies ❤️</h2>
            <div className="movie-list">
                {favorites.length === 0 ? (
                    <p>No favorite movies yet.</p>
                ) : (
                    favorites.map((movie) => <MovieCard key={movie.id} movie={movie} />)
                )}
            </div>
        </div>
    );
}

export default Favorites;
