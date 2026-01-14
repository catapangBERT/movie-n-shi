import "../css/Favorite.css"
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favorite () {
const { favorites } = useMovieContext();

if (favorites) {
    return <div className="favorites">
        <h2>Your Favorites</h2>
            <div className="movie-grid">
                        {favorites.map((movie) => (
                            <MovieCard movie={movie} key={movie.id} />
                        ))}
            </div>
        </div>}
    return <div className="favorite-empty">
        <h2>No Favorites Movies Yet</h2>
        <p>You can add movies here by hitting the heart button from your favorite movie</p>
    </div>

}
export default Favorite