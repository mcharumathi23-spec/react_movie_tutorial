import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function FavoritesPage() {
    const { favorites } = useMovieContext();

    return (
        <div className="favorites-page">
            <h2>My Favorite Movies ❤️</h2>
            <div className="movie-list">
                {favorites.length === 0 ? (
                    <p>No favorite movies yet.</p>
                ) : (
                    favorites.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))
                )}
            </div>
        </div>
    );
}

export default FavoritesPage;
