import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard.jsx';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const API_HOST = ['https://www', 'omdbapi', 'com/'].join('.');

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams({ s: 'Marvel', apikey: API_KEY });
    fetch(API_HOST + '?' + params.toString())
      .then((r) => r.json())
      .then((d) => (d.Response === 'True' ? setMovies(d.Search) : setError(d.Error || 'Ошибка')))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page">
      <h1 className="page__title">Популярная подборка: Marvel</h1>
      {loading && <p className="status-msg">Загрузка...</p>}
      {error && <p className="status-msg error">{error}</p>}
      <div className="movies-grid">
        {movies.map((m) => <MovieCard key={m.imdbID} movie={m} />)}
      </div>
    </section>
  );
}
