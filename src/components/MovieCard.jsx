import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.svg';
  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} state={{ movie }} className="movie-card__link">
        <img
          src={poster}
          alt={movie.Title}
          className="movie-card__poster"
          onError={(e) => { e.currentTarget.src = '/no-poster.svg'; }}
        />
        <div className="movie-card__info">
          <h3>{movie.Title}</h3>
          <p>{movie.Year} • {movie.Type}</p>
        </div>
      </Link>
    </article>
  );
}
