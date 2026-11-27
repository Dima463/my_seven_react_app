import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const API_HOST = ['https://www', 'omdbapi', 'com/'].join('.');

export default function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [movie, setMovie] = useState(location.state?.movie || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    const params = new URLSearchParams({ i: id, plot: 'full', apikey: API_KEY });
    Promise.resolve().then(() => { if (!ignore) setLoading(true); });
    fetch(API_HOST + '?' + params.toString())
      .then((r) => r.json())
      .then((d) => {
        if (ignore) return;
        if (d.Response === 'True') setMovie(d);
        else { setMovie(null); setError(d.Error || 'Не найдено'); }
      })
      .catch((e) => { if (!ignore) setError(e.message); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [id]);

  const poster = movie?.Poster && movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.svg';

  return (
    <section className="page">
      <button type="button" onClick={() => navigate(-1)} className="back-btn">← Назад</button>
      {error && <p className="status-msg error">{error}</p>}
      {movie && (
        <div className="details-card">
          <img
            src={poster}
            alt={movie.Title}
            className="details-card__poster"
            onError={(e) => { e.currentTarget.src = '/no-poster.svg'; }}
          />
          <div>
            <h1>{movie.Title} ({movie.Year})</h1>
            {loading && <p>Загрузка деталей...</p>}
            {movie.Genre && <p><b>Жанр:</b> {movie.Genre}</p>}
            {movie.Director && <p><b>Режиссёр:</b> {movie.Director}</p>}
            {movie.Actors && <p><b>В ролях:</b> {movie.Actors}</p>}
            {movie.imdbRating && <p><b>IMDb:</b> {movie.imdbRating}</p>}
            {movie.Plot && <p className="details-card__plot">{movie.Plot}</p>}
          </div>
        </div>
      )}
    </section>
  );
}
